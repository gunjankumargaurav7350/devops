const assert = require('assert');
const { TOOLS, invokeTool } = require('../mcp-server');

assert.strictEqual(TOOLS.length, 4);
const disk = invokeTool('check_agent_disk', { simulatedUsedPercent: 93 });
assert.strictEqual(disk.usedPercent, 93);
const healed = invokeTool('prune_docker_cache');
assert.strictEqual(healed.status, 'HEALED');
const gated = invokeTool('propose_terraform_fix_pr', { humanApproved: false });
assert.strictEqual(gated.status, 'PENDING_HUMAN_APPROVAL');
console.log('[PASS] MCP self-healing tool routing & approval gate verified.');
