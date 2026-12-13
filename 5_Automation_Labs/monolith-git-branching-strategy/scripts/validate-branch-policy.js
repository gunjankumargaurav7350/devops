// Validates monolith release-train Git branching & version tag rules
const RULES = {
  'feature/': ['develop'],
  'bugfix/': ['develop'],
  'release/': ['main', 'develop'],
  'hotfix/': ['main', 'develop'],
  'develop': ['release/']
};

function evaluateTransition(sourceBranch, targetBranch) {
  const s = String(sourceBranch || '').trim();
  const t = String(targetBranch || '').trim();
  const matchedPrefix = Object.keys(RULES).find((k) => (k.endsWith('/') ? s.startsWith(k) : s === k));
  if (!matchedPrefix) {
    return { allowed: false, reason: `Unrecognized source branch prefix: ${s}` };
  }
  const allowedTargets = RULES[matchedPrefix];
  const ok = allowedTargets.some((rule) => (rule.endsWith('/') ? t.startsWith(rule) : t === rule));
  return {
    allowed: ok,
    sourceBranch: s,
    targetBranch: t,
    reason: ok ? 'Branch transition conforms to monolith release-train policy' : `Disallowed merge: ${s} -> ${t}`
  };
}

function isValidReleaseTag(tag) {
  return /^v\d+\.\d+\.\d+(-rc\.\d+)?$/.test(String(tag || '').trim());
}

module.exports = { evaluateTransition, isValidReleaseTag };

if (require.main === module) {
  const [, , src = 'feature/order-billing', dst = 'develop', tag = 'v1.4.0'] = process.argv;
  const res = evaluateTransition(src, dst);
  console.log(JSON.stringify({ ...res, releaseTag: tag, validTag: isValidReleaseTag(tag) }, null, 2));
  process.exit(res.allowed && isValidReleaseTag(tag) ? 0 : 1);
}
