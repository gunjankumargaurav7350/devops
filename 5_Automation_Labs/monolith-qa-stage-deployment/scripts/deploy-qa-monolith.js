function createQaDeploymentSpec({ artifactTag, dbMigrationDryRunOk, targetHost }) {
  if (!dbMigrationDryRunOk) {
    throw new Error('Blocked QA deployment: database schema pre-check failed');
  }
  return {
    environment: 'qa',
    artifactTag,
    targetHost,
    readinessEndpoint: `https://${targetHost}/api/health/ready`,
    isolationControls: ['QA NSG restricts public ingress', 'Masked test data fixtures loaded', 'Separate Key Vault secret scope'],
    readyForFunctionalSuite: true
  };
}

module.exports = { createQaDeploymentSpec };

if (require.main === module) {
  const spec = createQaDeploymentSpec({
    artifactTag: process.argv[2] || '1.4.2-c0ffee1.412',
    dbMigrationDryRunOk: true,
    targetHost: process.argv[3] || 'vm-monolith-qa-01.internal'
  });
  console.log(JSON.stringify(spec, null, 2));
}
