const crypto = require('crypto');

function buildArtifactTag(version, commitSha, buildId) {
  const cleanVer = String(version || '').replace(/^v/, '');
  if (!/^\d+\.\d+\.\d+$/.test(cleanVer)) {
    throw new Error(`Invalid semantic version: ${version}`);
  }
  const shortSha = String(commitSha || '0000000').slice(0, 7);
  return `${cleanVer}-${shortSha}.${buildId}`;
}

function createManifest({ feedName, packageName, version, commitSha, buildId, payloadContent }) {
  const tag = buildArtifactTag(version, commitSha, buildId);
  const sha256 = crypto.createHash('sha256').update(String(payloadContent || '')).digest('hex');
  return {
    feedName,
    packageName,
    tag,
    gitTag: `v${version.replace(/^v/, '')}`,
    sha256,
    immutable: true,
    createdAtUtc: new Date().toISOString()
  };
}

module.exports = { buildArtifactTag, createManifest };

if (require.main === module) {
  const manifest = createManifest({
    feedName: 'monolith-enterprise-feed',
    packageName: 'erp-monolith-app',
    version: process.argv[2] || '1.4.2',
    commitSha: process.argv[3] || 'c0ffee1234',
    buildId: process.argv[4] || '412',
    payloadContent: 'monolith-binary-bundle-sample'
  });
  console.log(JSON.stringify(manifest, null, 2));
}
