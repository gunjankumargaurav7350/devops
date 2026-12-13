const assert = require('assert');
const { validateProdCabApproval } = require('../scripts/check-prod-cab-gate');

const ok = validateProdCabApproval({
  artifactTag: '2.0', rollbackTag: '1.9', qaFunctionalPassed: true,
  sastClean: true, inChangeFreezeWindow: false, approvers: ['a@c.com', 'b@c.com']
});
assert.strictEqual(ok.authorized, true);

const freeze = validateProdCabApproval({
  artifactTag: '2.0', rollbackTag: '1.9', qaFunctionalPassed: true,
  sastClean: true, inChangeFreezeWindow: true, approvers: ['a@c.com', 'b@c.com']
});
assert.strictEqual(freeze.authorized, false);
console.log('Production CAB approval tests passed.');
