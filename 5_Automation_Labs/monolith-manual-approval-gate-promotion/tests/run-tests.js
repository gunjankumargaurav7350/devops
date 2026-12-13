const assert = require('assert');
const { evaluatePromotionGate } = require('../scripts/verify-promotion-approval');

const ok = evaluatePromotionGate({
  artifactTag: '1.0.0', devHealthPassed: true, sastPassed: true,
  changeTicket: 'CHG123456', triggeredByEmail: 'a@x.com', approverEmail: 'b@x.com'
});
assert.strictEqual(ok.approved, true);

const selfApprove = evaluatePromotionGate({
  artifactTag: '1.0.0', devHealthPassed: true, sastPassed: true,
  changeTicket: 'CHG123456', triggeredByEmail: 'a@x.com', approverEmail: 'a@x.com'
});
assert.strictEqual(selfApprove.approved, false);
console.log('Manual approval promotion gate tests passed.');
