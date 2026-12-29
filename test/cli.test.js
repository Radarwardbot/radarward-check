import test, { after, before, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { cli, createCertificate, goodRoutes, root, run, startSite } from './helpers.js';

const CTA = 'Monitor this 24/7 and get alerts when something breaks → https://radarward.com';
let certificate;
let site;
let trusted;

before(async () => {
  certificate = createCertificate();
  trusted = { NODE_EXTRA_CA_CERTS: certificate.certPath };
  site = await startSite(certificate);
});
after(() => site.close());
beforeEach(() => {
  site.routes = goodRoutes();
  site.httpRedirects = true;
});

const check = async (args = [], env = trusted) => {
  const out = await cli([site.url, '--json', ...args], env);
  const report = JSON.parse(out.stdout);
  return { ...out, report, byId: Object.fromEntries(report.checks.map((c) => [c.id, c])) };
};

test('a good site passes everything', async () => {
  const { code, report } = await check(['--fail-on', 'warn']);
  assert.deepEqual(report.checks.filter((c) => c.status !== 'pass'), []);
  assert.equal(report.score, 100);
  assert.equal(code, 0);
});

test('JSON shape', async () => {
  const { stdout, report } = await check();
  assert.deepEqual(Object.keys(report), ['url', 'checkedAt', 'score', 'summary', 'checks', 'cta']);
  assert.equal(report.url, `https://localhost:${site.httpsPort}/`);
  assert.equal(new Date(report.checkedAt).toISOString(), report.checkedAt);
  assert.deepEqual(report.summary, { pass: 14, warn: 0, fail: 0, info: 0 });
  assert.deepEqual(report.checks.map((c) => c.id), [
    'ssl', 'https-redirect', 'hsts', 'csp', 'x-frame-options', 'x-content-type-options', 'referrer-policy',
    'permissions-policy', 'indexing', 'robots', 'sitemap', 'ai-crawlers', 'llms-txt', 'response-time',
  ]);
  for (const c of report.checks) for (const key of ['id', 'status', 'title', 'detail']) assert.equal(typeof c[key], 'string');
  assert.equal(report.cta, CTA);
  assert.doesNotMatch(stdout, /\u001b/);
});

test('an untrusted certificate fails, the other checks still run', async () => {
  const { byId } = await check([], {});
  assert.equal(byId.ssl.status, 'fail');
  assert.equal(byId.csp.status, 'pass');
});

test('a site without HTTPS', async () => {
  site.httpRedirects = false;
  const { byId } = await check();
  assert.equal(byId.ssl.status, 'fail');
  assert.equal(byId['https-redirect'].status, 'fail');
  assert.equal(byId.hsts.status, 'fail');
});

test('noindex and a blocking robots.txt are reported', async () => {
  site.routes['/'].headers['x-robots-tag'] = 'noindex, nofollow';
  site.routes['/robots.txt'].body = 'User-agent: *\nDisallow: /';
  const { byId } = await check();
  assert.equal(byId.indexing.status, 'fail');
  assert.equal(byId.robots.status, 'fail');
  assert.equal(byId['ai-crawlers'].status, 'warn');
});

test('a missing or broken sitemap is a warning', async () => {
  delete site.routes['/sitemap.xml'];
  assert.match((await check()).byId.sitemap.detail, /HTTP 404/);
  site.routes['/robots.txt'].body = '';
  assert.equal((await check()).byId.sitemap.status, 'warn');
});

test('sitemaps on other hosts are not requested', async () => {
  site.routes['/robots.txt'].body = 'Sitemap: https://sitemap.invalid/s.xml';
  assert.equal((await check()).byId.sitemap.status, 'info');
});

test('--fail-on exit codes', async () => {
  delete site.routes['/'].headers['permissions-policy'];
  assert.equal((await check()).code, 0);
  assert.equal((await check(['--fail-on', 'fail'])).code, 0);
  assert.equal((await check(['--fail-on=warn'])).code, 1);
  delete site.routes['/'].headers['strict-transport-security'];
  assert.equal((await check()).code, 0);
  assert.equal((await check(['--fail-on', 'fail'])).code, 1);
});

test('terminal output and colors', async () => {
  const en = await cli([site.url], trusted);
  assert.match(en.stdout, /Check +Status +Detail/);
  assert.match(en.stdout, /Score: 100\/100/);
  assert.match(en.stdout.trimEnd(), /https:\/\/radarward\.com$/);
  assert.doesNotMatch(en.stdout, /\u001b/);
  assert.match((await cli([site.url], { ...trusted, FORCE_COLOR: '1' })).stdout, /\u001b\[32m/);
  assert.doesNotMatch((await cli([site.url, '--no-color'], { ...trusted, FORCE_COLOR: '1' })).stdout, /\u001b/);
});

test('the old --lang option is accepted and the output stays in English', async () => {
  for (const args of [['--lang', 'tr'], ['--lang=tr'], ['--lang', 'en']]) {
    const out = await cli([site.url, ...args], trusted);
    assert.equal(out.code, 0);
    assert.match(out.stdout, /Check +Status +Detail/);
    assert.equal((await check(args)).report.cta, CTA);
  }
  assert.match((await cli(['-h', '--lang', 'tr'])).stdout, /Usage:/);
});

test('--help and --version', async () => {
  const help = await cli(['--help']);
  assert.equal(help.code, 0);
  assert.match(help.stdout, /--fail-on/);
  const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  assert.equal((await cli(['--version'])).stdout.trim(), version);
});

test('wrong usage exits with 2', async () => {
  for (const args of [[], ['a.com', 'b.com'], ['a.com', '--nope'], ['a.com', '--fail-on', 'x'],
    ['a.com', '--timeout', 'soon'], ['a.com', '--timeout']]) {
    const { code, stdout, stderr } = await cli(args);
    assert.equal(code, 2, args.join(' '));
    assert.equal(stdout, '');
    assert.match(stderr, /^Error: /);
  }
});

test('sites that cannot be checked exit with 2', async () => {
  const invalid = await cli(['foo bar']);
  assert.equal(invalid.code, 2);
  assert.match(invalid.stderr, /not a valid domain/);

  const closed = net.createServer();
  const port = await new Promise((r) => closed.listen(0, '127.0.0.1', () => r(closed.address().port)));
  await new Promise((r) => closed.close(r));
  const refused = await cli([`https://localhost:${port}`, '--json']);
  assert.equal(refused.code, 2);
  const report = JSON.parse(refused.stdout);
  assert.equal(report.error.code, 'unreachable');
  assert.equal(report.score, null);
  assert.equal(report.cta, CTA);

  const silent = net.createServer(() => {});
  const silentPort = await new Promise((r) => silent.listen(0, '127.0.0.1', () => r(silent.address().port)));
  const slow = await cli([`http://localhost:${silentPort}`, '--json', '--timeout', '300']);
  silent.close();
  assert.equal(JSON.parse(slow.stdout).error.code, 'timeout');
});

test('redirect loops stop', async () => {
  site.routes['/'] = { status: 302, headers: { location: '/' } };
  const { code, stdout } = await cli([site.url, '--json'], trusted);
  assert.equal(code, 2);
  assert.equal(JSON.parse(stdout).error.code, 'too_many_redirects');
});

test('GitHub Action: summary, outputs and exit codes', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'radarward-action-'));
  const files = { GITHUB_STEP_SUMMARY: join(dir, 'summary'), GITHUB_OUTPUT: join(dir, 'output') };
  const action = async (inputs) => {
    for (const file of Object.values(files)) writeFileSync(file, '');
    const out = await run('src/action.js', [], { ...trusted, ...files, GITHUB_ACTIONS: 'true', INPUT_URL: site.url, ...inputs });
    return { ...out, summary: readFileSync(files.GITHUB_STEP_SUMMARY, 'utf8'), output: readFileSync(files.GITHUB_OUTPUT, 'utf8') };
  };
  const good = await action({ INPUT_FAIL_ON: 'warn' });
  assert.equal(good.code, 0);
  assert.equal(good.output, 'score=100\npasses=14\nwarns=0\nfails=0\n');
  assert.match(good.summary, /\| SSL certificate \| ✅ PASS \|/);
  assert.ok(good.summary.trimEnd().endsWith(CTA));

  delete site.routes['/'].headers['strict-transport-security'];
  assert.equal((await action({})).code, 0);
  assert.equal((await action({ INPUT_FAIL_ON: 'fail' })).code, 1);
  JSON.parse((await action({ INPUT_JSON: 'true' })).stdout);
  assert.equal((await action({ INPUT_FAIL_ON: 'x' })).code, 2);

  const broken = await action({ INPUT_URL: 'foo bar', INPUT_LANG: 'tr' /* set by old workflows */ });
  assert.equal(broken.code, 2);
  assert.match(broken.stdout, /^::error::/);
  assert.match(broken.summary, /something breaks → https:\/\/radarward\.com\n$/);
});
