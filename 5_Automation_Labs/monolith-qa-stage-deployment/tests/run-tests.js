const assert = require('assert');
const { createQaDeploymentSpec } = require('../scripts/deploy-qa-monolith');

const spec = createQaDeploymentSpec({ artifactTag: '1.2.0', dbMigrationDryRunOk: true, targetHost: 'qa-01' });
assert.strictEqual(spec.environment, 'qa');
assert.strictEqual(spec.readyForFunctionalSuite, true);
assert.throws(() => createQaDeploymentSpec({ artifactTag: '1.2.0', dbMigrationDryRunOk: false, targetHost: 'qa-01' }));
console.log('QA stage deployment tests passed.');
