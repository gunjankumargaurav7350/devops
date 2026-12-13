const assert = require('assert');
const { buildArtifactTag, createManifest } = require('../scripts/package-and-tag-artifact');

assert.strictEqual(buildArtifactTag('v2.3.1', 'abcdef123456', '88'), '2.3.1-abcdef1.88');
const m = createManifest({ feedName: 'f', packageName: 'app', version: '2.3.1', commitSha: 'abcdef12', buildId: '88', payloadContent: 'bin' });
assert.strictEqual(m.gitTag, 'v2.3.1');
assert.strictEqual(m.sha256.length, 64);
assert.strictEqual(m.immutable, true);
assert.throws(() => buildArtifactTag('bad-ver', 'abc', '1'));
console.log('Artifact tagging & SHA-256 manifest tests passed.');
