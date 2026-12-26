import { CheckError, checkSite } from './run.js';
import { buildErrorReport, buildReport, errorMessage } from './report.js';
import { ctaText, renderTable, safeForActions, supportsColor, supportsUnicode } from './render.js';
import { LANGUAGES, translate } from './messages.js';
import { shouldFail } from './score.js';
import { VERSION } from './version.js';

const FLAGS = { '--json': 'json', '--no-color': 'noColor', '--help': 'help', '-h': 'help', '--version': 'version', '-v': 'version' };
const VALUES = { '--lang': 'lang', '--fail-on': 'failOn', '--timeout': 'timeout' };

/** @returns {{options: object, errors: [string, ...string[]][]}} */
export function parseArgs(argv) {
  const options = { lang: 'en', failOn: 'none', timeout: 10000, sites: [] };
  const errors = [];
  for (let i = 0; i < argv.length; i++) {
    const [, name, inline] = argv[i].match(/^(--[^=]+)=(.*)$/s) ?? [null, argv[i]];
    if (name in FLAGS && inline === undefined) options[FLAGS[name]] = true;
    else if (name in VALUES) options[VALUES[name]] = inline ?? argv[++i] ?? '';
    else if (name.startsWith('-')) errors.push(['unknown', name]);
    else options.sites.push(name);
  }
  if (!Object.hasOwn(LANGUAGES, options.lang)) {
    errors.push(['value', '--lang', 'en, tr']);
    options.lang = 'en';
  }
  if (!['none', 'fail', 'warn'].includes(options.failOn)) errors.push(['value', '--fail-on', 'fail, warn']);
  const timeout = Number(options.timeout);
  if (!Number.isInteger(timeout) || timeout < 1 || timeout > 600000) errors.push(['value', '--timeout', translate(options.lang).positive]);
  options.timeout = timeout;
  if (options.sites.length !== 1) errors.push(['one']);
  return { options, errors };
}

/** Never throws for a site that cannot be checked: returns a report with `error` instead. */
export async function createReport(site, { lang, timeout }) {
  try {
    return { report: buildReport(await checkSite(site, { timeout }), lang) };
  } catch (err) {
    const error = err instanceof CheckError ? err : new CheckError('internal', { message: String(err?.message ?? err) });
    return { report: buildErrorReport(site, error, lang), error };
  }
}

/** Runs the command and returns the exit code. */
export async function main(argv, { stdout = process.stdout, stderr = process.stderr, env = process.env } = {}) {
  const { options, errors } = parseArgs(argv);
  const { lang } = options;
  const t = translate(lang);
  const unicode = supportsUnicode(env);
  const cta = ctaText(lang, unicode);

  if (options.help) {
    stdout.write(`${t.help}\n${cta}\n`);
    return 0;
  }
  if (options.version) {
    stdout.write(`${VERSION}\n`);
    return 0;
  }
  if (errors.length) {
    const [key, ...params] = errors[0];
    stderr.write(`${t.error}: ${t.usage[key](...params)}\n${t.usage.hint}\n`);
    return 2;
  }

  const { report, error } = await createReport(options.sites[0], options);
  if (options.json) {
    stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  } else if (error) {
    stderr.write(safeForActions(`${t.error}: ${errorMessage(error, lang)}\n\n${cta}\n`, env));
  } else {
    const color = !options.noColor && supportsColor(stdout, env);
    stdout.write(`${renderTable(report, { lang, color, unicode, width: stdout.columns || 100 })}\n`);
  }
  if (error) return 2;
  return shouldFail(report.summary, options.failOn) ? 1 : 0;
}
