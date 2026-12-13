#!/usr/bin/env node
const assert = require("assert");

const ALLOWED_TRANSITIONS = {
  feature: ["develop"],
  hotfix: ["release", "main", "develop"],
  develop: ["release"],
  release: ["main", "develop"],
};

const PIPELINE_ROUTES = {
  develop: { pipeline: "dev-pipeline", tfvars: "terraform/env/dev.tfvars", audience: "Developers" },
  release: { pipeline: "qa-pipeline", tfvars: "terraform/env/qa.tfvars", audience: "Testing Team" },
  main: { pipeline: "prod-pipeline", tfvars: "terraform/env/prod.tfvars", audience: "End Users" },
};

function classifyBranch(branch) {
  if (!branch || typeof branch !== "string") throw new Error("Branch name is required");
  if (branch === "main" || branch === "master") return "main";
  if (branch === "develop") return "develop";
  if (branch.startsWith("feature/")) return "feature";
  if (branch.startsWith("release/") || /^release\d/.test(branch)) return "release";
  if (branch.startsWith("hotfix/")) return "hotfix";
  return "other";
}

function validateMerge(sourceBranch, targetBranch) {
  const srcType = classifyBranch(sourceBranch);
  const dstType = classifyBranch(targetBranch);
  const allowed = ALLOWED_TRANSITIONS[srcType] || [];
  if (!allowed.includes(dstType)) {
    return {
      allowed: false,
      reason: `Blocked: ${sourceBranch} (${srcType}) cannot merge directly into ${targetBranch} (${dstType}). Allowed targets: [${allowed.join(", ") || "none"}].`,
    };
  }
  return { allowed: true, route: PIPELINE_ROUTES[dstType] || null };
}

function resolvePipelineForBranch(branch) {
  const bType = classifyBranch(branch);
  return PIPELINE_ROUTES[bType] || { pipeline: "pr-quality-gate", tfvars: null, audience: "Engineering" };
}

if (require.main === module) {
  const src = process.argv[2];
  const dst = process.argv[3];
  if (!src) {
    console.log("Usage: node scripts/validate-gitflow.js <source-branch> [target-branch]");
    process.exit(0);
  }
  if (dst) {
    const res = validateMerge(src, dst);
    console.log(JSON.stringify(res, null, 2));
    if (!res.allowed) process.exit(2);
  } else {
    console.log(JSON.stringify(resolvePipelineForBranch(src), null, 2));
  }
}

module.exports = { classifyBranch, validateMerge, resolvePipelineForBranch };
