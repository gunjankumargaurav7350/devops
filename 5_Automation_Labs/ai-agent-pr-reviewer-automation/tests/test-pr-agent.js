const assert = require('assert');
const fs = require('fs');
const { analyzeDiff } = require('../scripts/pr-agent-reviewer');

const res = analyzeDiff(fs.readFileSync('tests/sample.diff', 'utf8'));
assert.strictEqual(res.findingCount, 2);
assert.strictEqual(res.blocked, true);
assert.strictEqual(res.requiresHumanApproval, true);
console.log('[PASS] PR Checker Agent diff analysis tests passed.');
