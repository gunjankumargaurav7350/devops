const assert = require('assert');
const fs = require('fs');
const { auditPats } = require('../scripts/check-pat-expiry');

const res = auditPats(JSON.parse(fs.readFileSync('tests/sample-pats.json', 'utf8')), 14, '2026-12-05T09:00:00Z');
assert.strictEqual(res[0].state, 'EXPIRING_SOON');
assert.strictEqual(res[1].overScoped, true);
console.log('[PASS] PAT expiry & over-scoped token checks passed.');
