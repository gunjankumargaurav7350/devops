const assert = require('assert');
const { evaluateTransition, isValidReleaseTag } = require('../scripts/validate-branch-policy');

assert.strictEqual(evaluateTransition('feature/invoice-fix', 'develop').allowed, true);
assert.strictEqual(evaluateTransition('feature/invoice-fix', 'main').allowed, false);
assert.strictEqual(evaluateTransition('hotfix/auth-patch', 'main').allowed, true);
assert.strictEqual(evaluateTransition('release/v2.1', 'main').allowed, true);
assert.strictEqual(isValidReleaseTag('v2.1.0'), true);
assert.strictEqual(isValidReleaseTag('v2.1.0-rc.1'), true);
assert.strictEqual(isValidReleaseTag('latest'), false);
console.log('All monolith branching policy tests passed (7 assertions).');
