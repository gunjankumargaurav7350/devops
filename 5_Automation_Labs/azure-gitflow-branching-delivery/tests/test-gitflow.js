const assert = require("assert");
const { classifyBranch, validateMerge, resolvePipelineForBranch } = require("../scripts/validate-gitflow");

// 1. Branch classification matching Git Flow strategy
assert.strictEqual(classifyBranch("feature/checkout"), "feature");
assert.strictEqual(classifyBranch("feature/accounts"), "feature");
assert.strictEqual(classifyBranch("release/1.0"), "release");
assert.strictEqual(classifyBranch("release1.2"), "release");
assert.strictEqual(classifyBranch("hotfix/1"), "hotfix");
assert.strictEqual(classifyBranch("develop"), "develop");
assert.strictEqual(classifyBranch("main"), "main");

// 2. Valid PR paths
assert.strictEqual(validateMerge("feature/checkout", "develop").allowed, true);
assert.strictEqual(validateMerge("feature/accounts", "develop").allowed, true);
assert.strictEqual(validateMerge("release/1.0", "main").allowed, true);
assert.strictEqual(validateMerge("release1.2", "main").allowed, true);
assert.strictEqual(validateMerge("hotfix/1", "release1.2").allowed, true);
assert.strictEqual(validateMerge("hotfix/1", "main").allowed, true);

// 3. Disallowed direct promotion
assert.strictEqual(validateMerge("feature/checkout", "main").allowed, false);
assert.strictEqual(validateMerge("feature/accounts", "release1.2").allowed, false);

// 4. Environment pipeline routing
assert.strictEqual(resolvePipelineForBranch("develop").pipeline, "dev-pipeline");
assert.strictEqual(resolvePipelineForBranch("release1.2").pipeline, "qa-pipeline");
assert.strictEqual(resolvePipelineForBranch("release/1.0").audience, "Testing Team");
assert.strictEqual(resolvePipelineForBranch("main").pipeline, "prod-pipeline");
assert.strictEqual(resolvePipelineForBranch("main").audience, "End Users");

console.log("[PASS] Git Flow branching rules and environment pipeline routing verified.");
