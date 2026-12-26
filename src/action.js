// Entry point of the GitHub Action (see action.yml). Inputs arrive as environment variables.
import { appendFileSync } from 'node:fs';
import { createReport, parseArgs } from './cli.js';
import { renderMarkdown, renderTable, safeForActions } from './render.js';
import { translate } from './messages.js';
import { shouldFail } from './score.js';

const { INPUT_URL = '', INPUT_LANG, INPUT_FAIL_ON, INPUT_TIMEOUT, INPUT_JSON } = process.env;

const { options, errors } = parseArgs([
  `--lang=${INPUT_LANG || 'en'}`,
  `--fail-on=${INPUT_FAIL_ON || 'none'}`,
  `--timeout=${INPUT_TIMEOUT || '10000'}`,
]);
options.sites = [INPUT_URL];
const usageErrors = errors.filter(([key]) => key !== 'one');
const t = translate(options.lang);

// Newlines and "%" have a special meaning in workflow commands.
const annotate = (text) =>
  console.log(`::error::${text.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A')}`);

if (usageErrors.length) {
  const [key, ...params] = usageErrors[0];
  annotate(t.usage[key](...params));
  process.exitCode = 2;
} else {
  const { report, error } = await createReport(INPUT_URL, options);
  if (INPUT_JSON === 'true') console.log(JSON.stringify(report, null, 2));
  else if (!error) console.log(renderTable(report, { lang: options.lang, width: 120 }));

  const { GITHUB_STEP_SUMMARY: summaryFile, GITHUB_OUTPUT: outputFile } = process.env;
  if (summaryFile) appendFileSync(summaryFile, renderMarkdown(report, options.lang));
  if (outputFile) {
    const { pass, warn, fail } = report.summary;
    appendFileSync(outputFile, `score=${report.score ?? ''}\npasses=${pass}\nwarns=${warn}\nfails=${fail}\n`);
  }
  if (error) {
    annotate(report.error.message);
    console.log(safeForActions(report.cta));
    process.exitCode = 2;
  } else if (shouldFail(report.summary, options.failOn)) {
    annotate(`radarward-check: ${t.counts(report.summary)}`);
    process.exitCode = 1;
  }
}
