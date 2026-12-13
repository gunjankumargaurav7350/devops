const assert = require('assert');
const { evaluateSastBundle } = require('../scripts/evaluate-sast-gates');

const clean = {
  application: 'erp-core',
  commitSha: 'abc1234',
  sonarqube: { qualityGate: 'PASSED', blockerIssues: 0 },
  checkmarx: { critical: 0, high: 0 },
  blackduck: { criticalCves: 0, prohibitedLicenses: [] }
};
assert.strictEqual(evaluateSastBundle(clean).passed, true);

const dirty = JSON.parse(JSON.stringify(clean));
dirty.checkmarx.high = 1;
dirty.blackduck.prohibitedLicenses = ['AGPL-3.0'];
const bad = evaluateSastBundle(dirty);
assert.strictEqual(bad.passed, false);
assert.strictEqual(bad.failures.length, 2);
console.log('SAST gate evaluator tests passed.');
