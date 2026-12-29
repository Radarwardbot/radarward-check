export const messages = {
  cta: 'Monitor this 24/7 and get alerts when something breaks → https://radarward.com',
  columns: { check: 'Check', status: 'Status', detail: 'Detail' },
  statuses: { pass: 'PASS', warn: 'WARN', fail: 'FAIL', info: 'INFO' },
  score: 'Score',
  counts: (c) => `${c.pass} passed, ${c.warn} warning${c.warn === 1 ? '' : 's'}, ${c.fail} failed, ${c.info} info`,
  titles: {
    ssl: 'SSL certificate',
    'https-redirect': 'HTTP to HTTPS redirect',
    hsts: 'Strict-Transport-Security',
    csp: 'Content-Security-Policy',
    'x-frame-options': 'X-Frame-Options',
    'x-content-type-options': 'X-Content-Type-Options',
    'referrer-policy': 'Referrer-Policy',
    'permissions-policy': 'Permissions-Policy',
    indexing: 'Indexing (noindex)',
    robots: 'robots.txt',
    sitemap: 'Sitemap',
    'ai-crawlers': 'AI crawler access',
    'llms-txt': 'llms.txt',
    'response-time': 'Response time',
  },
  details: {
    'ssl.ok': (p) => `Valid and trusted, expires on ${p.date} (${p.days} days left)${p.issuer ? `, issued by ${p.issuer}` : ''}.`,
    'ssl.soon': (p) => `Expires soon: ${p.date} (${p.days} days left). Make sure it is renewed.`,
    'ssl.expired': (p) => `The certificate of ${p.host} expired on ${p.date}. Browsers show a security warning.`,
    'ssl.notYet': (p) => `The certificate of ${p.host} is not valid yet.`,
    'ssl.name': (p) => `The certificate does not cover ${p.host}. Browsers show a security warning.`,
    'ssl.untrusted': (p) => `The certificate of ${p.host} is not trusted (${p.code}).`,
    'ssl.none': (p) => `The site does not work over HTTPS${p.code ? ` (${p.code})` : ''}.`,
    'ssl.error': (p) => `The certificate of ${p.host} could not be read (${p.code}).`,
    'redirect.ok': (p) => `Redirects to ${p.url} (HTTP ${p.status}).`,
    'redirect.none': (p) => `http:// does not redirect to https:// (HTTP ${p.status}).`,
    'redirect.downgrade': (p) => `HTTPS redirects back to an insecure address: ${p.url}`,
    'redirect.closed': (p) => `No answer over plain HTTP (${p.code}), so there is nothing to redirect.`,
    'redirect.port': () => 'Not checked for an address with a custom port.',
    'header.missing': () => 'The header is missing.',
    'header.present': () => 'The header is set.',
    'header.value': (p) => `Set to ${p.value}.`,
    'header.invalid': (p) => `The value is not valid: ${p.value}`,
    'hsts.ok': (p) => `Set for ${p.days} days.`,
    'hsts.short': (p) => `Set for only ${p.days} days; at least 180 days is recommended.`,
    'hsts.off': () => 'The header has no usable max-age, so it has no effect.',
    'hsts.missing': () => 'The header is missing. Browsers may still try the insecure address first.',
    'hsts.noHttps': () => 'Has no effect because the page is not served over HTTPS.',
    'csp.ok': () => 'A policy is set (its rules are not graded).',
    'csp.meta': () => 'A policy is set with a meta tag (its rules are not graded).',
    'csp.reportOnly': () => 'The policy is report-only, so it blocks nothing.',
    'xfo.csp': () => 'Covered by CSP frame-ancestors.',
    'xfo.missing': () => 'Missing, and there is no CSP frame-ancestors. Other sites can embed the page in a frame.',
    'referrer.unsafe': () => 'unsafe-url sends the full address to other sites.',
    'index.ok': () => 'No noindex found; search engines may index the page.',
    'index.noindex': (p) => `noindex found in ${p.sources}. Search engines will not list this page.`,
    'index.other': (p) => `noindex found only for: ${p.agents}.`,
    'index.denied': (p) => `The page answered HTTP ${p.status}. It may be blocking automated tools, so other results may not match what visitors see.`,
    'index.httpError': (p) => `The page answered HTTP ${p.status}. Pages with errors are not indexed.`,
    'robots.ok': () => 'Found; search engines may crawl the page.',
    'robots.missing': (p) => `Not found (HTTP ${p.status}). Crawlers assume everything is allowed.`,
    'robots.html': () => 'The address returns an HTML page instead of a robots.txt file.',
    'robots.error': (p) => `Could not be read${p.status ? ` (HTTP ${p.status})` : ''}. Search engines may pause crawling.`,
    'robots.all': (p) => `Blocks all crawlers, including Googlebot, from ${p.path}`,
    'robots.engines': (p) => `Blocks ${p.bots} from ${p.path}`,
    'robots.others': (p) => `Googlebot and Bingbot are allowed; other crawlers are blocked from ${p.path}`,
    'sitemap.ok': (p) => `Declared in robots.txt and readable: ${p.url}${p.count > 1 ? ` (${p.count} in total)` : ''}`,
    'sitemap.undeclared': (p) => `Found at ${p.path}. Adding it to robots.txt helps crawlers find it.`,
    'sitemap.broken': (p) => `Declared in robots.txt but is not a readable sitemap${p.status ? ` (HTTP ${p.status})` : ''}: ${p.url}`,
    'sitemap.external': (p) => `Declared on another host, not fetched: ${p.url}`,
    'sitemap.missing': () => 'Not declared in robots.txt and not found at /sitemap.xml.',
    'ai.ok': (p) => `All ${p.total} checked AI crawlers are allowed by robots.txt.`,
    'ai.all': (p) => `All ${p.total} checked AI crawlers are blocked by robots.txt.`,
    'ai.some': (p) => `${p.allowed} of ${p.total} allowed. Blocked: ${p.bots}`,
    'ai.training': (p) => `${p.allowed} of ${p.total} allowed. Only training crawlers are blocked, often on purpose: ${p.bots}`,
    'ai.unknown': () => 'Unknown because robots.txt could not be read.',
    'llms.ok': () => 'Found.',
    'llms.missing': () => 'Not found. The file is optional.',
    'llms.html': () => '/llms.txt returns an HTML page instead of a text file.',
    'llms.empty': () => '/llms.txt is empty.',
    'time.ok': (p) => `The server answered in ${p.ms} ms.`,
    'time.slow': (p) => `The server answered in ${p.ms} ms; under 2000 ms is expected.`,
  },
  errors: {
    invalid_domain: (p) => `"${p.input}" is not a valid domain or http(s) address.`,
    dns_not_found: (p) => `The domain ${p.host} was not found. Check the spelling.`,
    timeout: (p) => `${p.host} did not answer within ${p.ms} ms.`,
    too_many_redirects: (p) => `${p.host} redirects too many times.`,
    unreachable: (p) => `${p.host} could not be reached (${p.code}).`,
    internal: (p) => `Unexpected error: ${p.message}`,
  },
  error: 'Error',
  usage: {
    unknown: (o) => `Unknown option: ${o}`,
    value: (o, allowed) => `${o} expects ${allowed}.`,
    one: () => 'Give exactly one website address.',
    hint: 'Run radarward-check --help for usage.',
  },
  positive: 'a number of milliseconds between 1 and 600000',
  help: `radarward-check: one-time check of a website's HTTPS, security headers,
robots.txt, sitemap, llms.txt, AI crawler access and indexing.

Usage:
  radarward-check <domain or URL> [options]

Options:
  --json              Print the result as JSON
  --fail-on <level>   Exit with 1 on at least one FAIL (fail),
                      or on at least one WARN or FAIL (warn)
  --timeout <ms>      Time limit per request (default: 10000)
  --no-color          Turn colors off (NO_COLOR works too)
  -h, --help          Show this help
  -v, --version       Show the version

Exit codes:
  0  The check ran
  1  --fail-on condition was met
  2  Wrong usage, or the site could not be checked

Example:
  radarward-check example.com --fail-on fail
`,
};
