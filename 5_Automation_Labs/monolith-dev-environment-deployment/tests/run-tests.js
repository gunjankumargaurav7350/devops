const assert = require('assert');
const { buildDevReleasePlan } = require('../scripts/deploy-dev-monolith');

const p = buildDevReleasePlan({ artifactTag: '1.0.0-abc1234.10', targetHost: '10.42.1.10' });
assert.strictEqual(p.environment, 'dev');
assert.strictEqual(p.healthCheckUrl, 'http://10.42.1.10:8080/health');
assert.strictEqual(p.steps.length, 5);
assert.throws(() => buildDevReleasePlan({ artifactTag: '' }));
console.log('Dev deployment orchestration tests passed.');
