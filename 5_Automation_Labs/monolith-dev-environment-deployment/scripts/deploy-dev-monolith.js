function buildDevReleasePlan({ artifactTag, targetHost, appPort, healthPath }) {
  if (!artifactTag || !targetHost) {
    throw new Error('artifactTag and targetHost are required');
  }
  const releaseDir = `/opt/monolith/releases/${artifactTag}`;
  return {
    environment: 'dev',
    artifactTag,
    targetHost,
    releaseDir,
    symlinkTarget: '/opt/monolith/current',
    serviceUnit: 'monolith-web.service',
    healthCheckUrl: `http://${targetHost}:${appPort || 8080}${healthPath || '/health'}`,
    steps: [
      `Download immutable tag ${artifactTag} from Azure Artifacts`,
      `Verify SHA-256 checksum & unpack into ${releaseDir}`,
      'Render Dev configuration without plaintext secrets (Key Vault refs)',
      `Flip /opt/monolith/current symlink to ${releaseDir} and restart systemd`,
      'Execute 5-retry HTTP 200 smoke probe before marking Dev green'
    ]
  };
}

module.exports = { buildDevReleasePlan };

if (require.main === module) {
  const plan = buildDevReleasePlan({
    artifactTag: process.argv[2] || '1.4.2-c0ffee1.412',
    targetHost: process.argv[3] || 'vm-monolith-dev-01.internal'
  });
  console.log(JSON.stringify(plan, null, 2));
}
