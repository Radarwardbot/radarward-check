/** Points per check; they add up to 100. */
export const WEIGHTS = {
  ssl: 20,
  'https-redirect': 10,
  hsts: 6,
  csp: 6,
  'x-frame-options': 5,
  'x-content-type-options': 5,
  'referrer-policy': 3,
  'permissions-policy': 2,
  indexing: 15,
  robots: 8,
  sitemap: 7,
  'ai-crawlers': 8,
  'llms-txt': 3,
  'response-time': 2,
};

const EARNED = { pass: 1, warn: 0.5, fail: 0 };

/** Pass earns all points, warn half, fail none. Info is left out of the calculation. */
export function scoreOf(checks) {
  let earned = 0;
  let possible = 0;
  for (const { id, status } of checks) {
    if (!(status in EARNED)) continue;
    possible += WEIGHTS[id];
    earned += WEIGHTS[id] * EARNED[status];
  }
  return possible ? Math.round((earned / possible) * 100) : 0;
}

export function countsOf(checks) {
  const counts = { pass: 0, warn: 0, fail: 0, info: 0 };
  for (const { status } of checks) counts[status]++;
  return counts;
}

/** Does this result make the process exit with 1? */
export const shouldFail = (summary, failOn) =>
  (failOn === 'fail' && summary.fail > 0) || (failOn === 'warn' && summary.fail + summary.warn > 0);
