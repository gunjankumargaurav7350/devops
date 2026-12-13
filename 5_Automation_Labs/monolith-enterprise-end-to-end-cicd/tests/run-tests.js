const assert = require('assert');
const { STAGES, verifyPipelineCompleteness } = require('../scripts/orchestrate-e2e-pipeline');

assert.strictEqual(STAGES.length, 10);
assert.strictEqual(verifyPipelineCompleteness(STAGES).complete, true);
assert.strictEqual(verifyPipelineCompleteness(STAGES.slice(0, 8)).missing.length, 2);
console.log('End-to-end 10-stage pipeline completeness tests passed.');
