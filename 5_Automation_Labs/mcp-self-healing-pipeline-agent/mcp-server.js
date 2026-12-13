#!/usr/bin/env node
const TOOLS = [
  { name: 'get_pipeline_logs', readOnly: true, description: 'Fetches last 200 lines of failed CI job logs' },
  { name: 'check_agent_disk', readOnly: true, description: 'Checks runner disk free percentage' },
  { name: 'prune_docker_cache', readOnly: false, requiresApproval: false, description: 'Safely cleans dangling build cache on non-prod runner' },
  { name: 'propose_terraform_fix_pr', readOnly: false, requiresApproval: true, description: 'Opens remediation PR requiring human review' }
];

function invokeTool(toolName, args = {}) {
  const tool = TOOLS.find((t) => t.name === toolName);
  if (!tool) throw new Error(`Unknown MCP tool: ${toolName}`);

  if (tool.requiresApproval && !args.humanApproved) {
    return { status: 'PENDING_HUMAN_APPROVAL', tool: toolName, message: 'Approval required before executing production remediation.' };
  }

  if (toolName === 'check_agent_disk') {
    return { status: 'OK', tool: toolName, usedPercent: args.simulatedUsedPercent ?? 91 };
  }
  if (toolName === 'prune_docker_cache') {
    return { status: 'HEALED', tool: toolName, reclaimedGb: 18.4 };
  }
  return { status: 'OK', tool: toolName, args };
}

if (require.main === module) {
  console.log(JSON.stringify({ protocol: 'MCP-1.0', tools: TOOLS }, null, 2));
}

module.exports = { TOOLS, invokeTool };
