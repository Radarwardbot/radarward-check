# radarward-check

> [!IMPORTANT]
> **This project has been replaced by [radarward-cli](https://github.com/Radarwardbot/radarward-cli).** It runs the same checks and adds on-page SEO and broken links:
>
> ```bash
> npx github:Radarwardbot/radarward-cli check example.com
> ```
>
> For GitHub Actions, use [radarward-action](https://github.com/Radarwardbot/radarward-action) instead of `Radarwardbot/radarward-check@v1`. This repository is archived and read-only. It gets no more updates, and the text below is kept for reference.

[![CI](https://github.com/Radarwardbot/radarward-check/actions/workflows/ci.yml/badge.svg)](https://github.com/Radarwardbot/radarward-check/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js 18+](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](package.json)

A free, open-source command-line tool and GitHub Action by [Radarward](https://radarward.com) that checks a website once: HTTPS and SSL, security headers, robots.txt, sitemap, llms.txt, AI crawler access and noindex. No account, no API key, no dependencies.

```bash
npx github:Radarwardbot/radarward-check example.com
```

With npm 12 or newer, add `--allow-git=root` (see [Usage](#usage)).

## Sample output

Real output for `example.com`, taken on 26 December 2026:

```text
radarward-check  https://example.com/

Check                      Status  Detail
──────────────────────────────────────────────────────────────────────────────────────────────────
SSL certificate            ✔ PASS  Valid and trusted, expires on 2027-02-22 (58 days left), issued
                                   by SSL Corporation.
HTTP to HTTPS redirect     ✖ FAIL  http:// does not redirect to https:// (HTTP 200).
Strict-Transport-Security  ✖ FAIL  The header is missing. Browsers may still try the insecure
                                   address first.
Content-Security-Policy    ▲ WARN  The header is missing.
X-Frame-Options            ▲ WARN  Missing, and there is no CSP frame-ancestors. Other sites can
                                   embed the page in a frame.
X-Content-Type-Options     ▲ WARN  The header is missing.
Referrer-Policy            ▲ WARN  The header is missing.
Permissions-Policy         ▲ WARN  The header is missing.
Indexing (noindex)         ✔ PASS  No noindex found; search engines may index the page.
robots.txt                 ▲ WARN  Not found (HTTP 404). Crawlers assume everything is allowed.
Sitemap                    ▲ WARN  Not declared in robots.txt and not found at /sitemap.xml.
AI crawler access          ✔ PASS  All 11 checked AI crawlers are allowed by robots.txt.
llms.txt                   ● INFO  Not found. The file is optional.
Response time              ✔ PASS  The server answered in 149 ms.
──────────────────────────────────────────────────────────────────────────────────────────────────
Score: 65/100  (4 passed, 7 warnings, 2 failed, 1 info)

Monitor this 24/7 and get alerts when something breaks → https://radarward.com
```

## Usage

You need Node.js 18 or newer and Git. Nothing has to be installed first:

```bash
npx github:Radarwardbot/radarward-check example.com
```

npm 12 and newer block packages from Git by default and stop with `EALLOWGIT`. Allow it for this one command:

```bash
npx --allow-git=root github:Radarwardbot/radarward-check example.com
```

More examples:

```bash
npx github:Radarwardbot/radarward-check https://example.com/page --json
npx github:Radarwardbot/radarward-check example.com --fail-on fail
```

The package is not on npm yet. If it is published there, the short form `npx radarward-check example.com` will work too.

Or run it from a clone:

```bash
git clone https://github.com/Radarwardbot/radarward-check.git
node radarward-check/bin/radarward-check.js example.com
```

### Options

| Option | Meaning | Default |
| --- | --- | --- |
| `--json` | Print the result as JSON | Table |
| `--fail-on <fail\|warn>` | Exit with 1 on at least one FAIL (`fail`), or on at least one WARN or FAIL (`warn`) | Off |
| `--timeout <ms>` | Time limit per request | `10000` |
| `--no-color` | Turn colors off. The `NO_COLOR` variable works too | Colors in a terminal |
| `-h`, `--help` | Show the help | |
| `-v`, `--version` | Show the version | |

| Exit code | Meaning |
| --- | --- |
| `0` | The check ran |
| `1` | The `--fail-on` condition was met |
| `2` | Wrong usage, or the site could not be checked |

## What does it check?

| Check | Points | Result |
| --- | --- | --- |
| SSL certificate | 20 | FAIL if it is expired, untrusted or for another host; WARN if fewer than 30 days are left |
| HTTP to HTTPS redirect | 10 | FAIL if `http://` does not lead to `https://` |
| Strict-Transport-Security | 6 | FAIL if missing or switched off; WARN if shorter than 180 days |
| Content-Security-Policy | 6 | WARN if missing or report-only. The rules themselves are not graded |
| X-Frame-Options | 5 | WARN if missing or invalid. CSP `frame-ancestors` counts as equivalent |
| X-Content-Type-Options | 5 | WARN if it is not `nosniff` |
| Referrer-Policy | 3 | WARN if missing, invalid or `unsafe-url` |
| Permissions-Policy | 2 | WARN if missing |
| Indexing | 15 | FAIL on `noindex` in the robots meta tag or `X-Robots-Tag`, or on an error page |
| robots.txt | 8 | FAIL if Googlebot or Bingbot is blocked; WARN if the file is missing |
| Sitemap | 7 | WARN if none is found, or if a sitemap declared in robots.txt is not readable |
| AI crawler access | 8 | WARN if search or assistant crawlers are blocked; INFO if only training crawlers are |
| llms.txt | 3 | INFO if missing, because the file is optional; WARN if it is an HTML page or empty |
| Response time | 2 | WARN if the server needs more than 2 seconds. Never FAIL |

AI crawlers: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, meta-externalagent, Bytespider and CCBot. The rules are matched as described in [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309): a crawler's own group overrides `*`, the longest rule wins, and Allow wins a tie.

The tool only sends normal GET requests to the site you enter and the addresses it redirects to. It does not attack, log in or change anything.

### Score

PASS earns all points of a check, WARN half and FAIL none. INFO results are left out. The score is the share of earned points, from 0 to 100.

The score is a quick overview, not a guarantee. A site with `noindex` can still score well while being invisible in search, so read the FAIL lines first.

## JSON output

`--json` prints one object. Use the `id` and `status` values in your code; titles and details are meant for people.

```json
{
  "url": "https://example.com/",
  "checkedAt": "2026-12-26T15:49:23.207Z",
  "score": 65,
  "summary": { "pass": 4, "warn": 7, "fail": 2, "info": 1 },
  "checks": [
    {
      "id": "https-redirect",
      "status": "fail",
      "title": "HTTP to HTTPS redirect",
      "detail": "http:// does not redirect to https:// (HTTP 200)."
    }
  ],
  "cta": "Monitor this 24/7 and get alerts when something breaks → https://radarward.com"
}
```

`checks` is shortened here. Some checks also have a `data` object, for example the days left on the certificate or the state of each AI crawler. If the site could not be checked, `score` is `null`, `checks` is empty and there is an `error` object with `code` and `message`.

## Use in CI

`--fail-on` turns the check into a gate, for example after a deploy:

```bash
npx --yes github:Radarwardbot/radarward-check example.com --fail-on fail
```

`--fail-on warn` is strict: a slow response can fail the job too.

## GitHub Action

```yaml
- uses: Radarwardbot/radarward-check@v1
  with:
    url: example.com
    fail-on: fail
```

The result appears in the job summary. A complete workflow that runs on push and every week is in [examples/radarward-check.yml](examples/radarward-check.yml).

| Input | Meaning | Default |
| --- | --- | --- |
| `url` | Website to check (required) | |
| `fail-on` | `none`, `fail` or `warn` | `none` |
| `json` | `true` prints JSON in the log instead of the table | `false` |
| `timeout` | Time limit per request in milliseconds | `10000` |

Outputs: `score`, `passes`, `warns` and `fails`. The action uses the Node.js of the runner, which GitHub-hosted runners already have.

## Development

```bash
git clone https://github.com/Radarwardbot/radarward-check.git
cd radarward-check
npm test
```

There is nothing to install or build. The tests run against local servers and need `openssl` to create a temporary certificate. Issues and pull requests are welcome.

## FAQ

### What is the difference between radarward-check and Radarward?

radarward-check is a free, open-source, one-time check that you run yourself. It looks at one page and a few public files, and it forgets the result when it is done.

[Radarward](https://github.com/Radarwardbot/radarward) is your 24/7 AI agent for SEO, uptime and security, with a free plan. It adds:

- alerts by email and Telegram
- history and score changes
- deep crawls of many pages
- AI-written fixes, and WordPress fixes
- Google Search Console data and a public status page
- reports
- MCP access for AI assistants

The free plan covers 1 site, 500 pages per week and an uptime check every 5 minutes. MCP, the read API, Google Search Console data and a public status page are free on every plan. Write access, Telegram and other advanced features are available on request: open a ticket in the support section of your [dashboard](https://radarward.com/login), or write to [info@radarward.com](mailto:info@radarward.com).

If you only want to look now and then, this tool is enough.

### Does it send my data to Radarward?

No. The requests go from your computer straight to the site you check.

### Why is a result different from what I see in my browser?

Some sites block automated tools or answer them differently. If the page answers with HTTP 401, 403 or 429, the Indexing line says so. A certificate can also be trusted by your browser but not by Node.js, for example when an intermediate certificate is missing.

### Should I allow every AI crawler?

That is your decision. Blocking training crawlers is common and does not lower the score. Blocking search crawlers such as OAI-SearchBot can keep your site out of AI answers, so the tool warns about it.

## Related

- [radarward](https://github.com/Radarwardbot/radarward): Radarward documentation, roadmap and feedback
- [radarward-skills](https://github.com/Radarwardbot/radarward-skills): Free website check skill for Claude Code, Cursor and Codex
- [radarward-mcp](https://github.com/Radarwardbot/radarward-mcp): MCP connection for AI assistants
- [radarward-examples](https://github.com/Radarwardbot/radarward-examples): Examples for the free check API
- [awesome-website-monitoring](https://github.com/Radarwardbot/awesome-website-monitoring): Curated list of technical SEO and monitoring tools

[Website](https://radarward.com) · [X: @radarwardbot](https://x.com/radarwardbot) · [Instagram: @radarward](https://www.instagram.com/radarward) · [info@radarward.com](mailto:info@radarward.com)

## License

[MIT](LICENSE)
