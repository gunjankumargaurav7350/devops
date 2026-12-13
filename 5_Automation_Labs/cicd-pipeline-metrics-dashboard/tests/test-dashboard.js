const assert = require('assert');
const fs = require('fs');
const { computeMetrics, renderHtml } = require('../scripts/build-dashboard');

const runs = JSON.parse(fs.readFileSync('tests/sample-runs.json', 'utf8'));
const m = computeMetrics(runs);
assert.strictEqual(m.total, 4);
assert.strictEqual(m.successRatePct, 75.0);
assert.strictEqual(m.avgDurationMinutes, 4.3);
assert(renderHtml(m, runs).includes('Success Rate: 75%'));
console.log('[PASS] Pipeline dashboard metrics & HTML renderer verified.');
