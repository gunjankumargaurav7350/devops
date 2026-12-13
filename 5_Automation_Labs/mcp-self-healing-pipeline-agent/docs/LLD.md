# Low-Level Design — MCP Self-Healing Pipeline Agent

- `mcp-server.js`: Exposes 4 typed MCP tools (`get_pipeline_logs`, `check_agent_disk`, `prune_docker_cache`, `propose_terraform_fix_pr`) with explicit `readOnly` and `requiresApproval` metadata.
- `tests/test-mcp-heal.js`: Validates tool discovery, simulated disk recovery, and approval blocking when `humanApproved=false`.

```mermaid
sequenceDiagram
    autonumber
    participant CI as Failed Job
    participant AG as MCP Client Agent
    participant MS as mcp-server.js
    CI->>AG: Job failed (No space left on device)
    AG->>MS: invokeTool("check_agent_disk")
    MS-->>AG: usedPercent: 93
    AG->>MS: invokeTool("prune_docker_cache")
    MS-->>AG: status: HEALED, reclaimedGb: 18.4
```
