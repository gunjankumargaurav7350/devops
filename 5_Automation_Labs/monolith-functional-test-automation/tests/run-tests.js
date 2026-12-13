const assert = require('assert');
const { parseJunitSummary } = require('../scripts/run-functional-suite');

const ok = parseJunitSummary('<testsuite tests="20" failures="0" errors="0" skipped="0"></testsuite>');
assert.strictEqual(ok.gatePassed, true);
assert.strictEqual(ok.passRatePct, 100);

const bad = parseJunitSummary('<testsuite tests="20" failures="2" errors="0" skipped="0"></testsuite>');
assert.strictEqual(bad.gatePassed, false);
assert.strictEqual(bad.passRatePct, 90);
console.log('Functional test JUnit parser tests passed.');
