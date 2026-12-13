const fs = require('fs');
const path = require('path');

function parseJunitSummary(xmlText) {
  const m = xmlText.match(/<testsuite[^>]*tests="(\d+)"[^>]*failures="(\d+)"[^>]*errors="(\d+)"(?:[^>]*skipped="(\d+)")?/i);
  if (!m) throw new Error('Invalid JUnit testsuite XML');
  const tests = Number(m[1]);
  const failures = Number(m[2]);
  const errors = Number(m[3]);
  const skipped = Number(m[4] || 0);
  const executed = Math.max(0, tests - skipped);
  const passedCount = Math.max(0, executed - failures - errors);
  const passRatePct = executed === 0 ? 0 : Number(((passedCount / executed) * 100).toFixed(2));
  return {
    tests,
    executed,
    passedCount,
    failures,
    errors,
    skipped,
    passRatePct,
    gatePassed: tests > 0 && failures === 0 && errors === 0
  };
}

module.exports = { parseJunitSummary };

if (require.main === module) {
  const xmlPath = process.argv[2] || path.join(__dirname, '..', 'tests', 'sample-junit.xml');
  const summary = parseJunitSummary(fs.readFileSync(xmlPath, 'utf8'));
  console.log(JSON.stringify(summary, null, 2));
  process.exit(summary.gatePassed ? 0 : 1);
}
