# Self-Healing Pipeline Agent using MCP

Model Context Protocol (`MCP-1.0`) server exposing structured diagnostic tools (`get_pipeline_logs`, `check_agent_disk`), non-prod safe auto-remediation (`prune_docker_cache`), and human-gated infrastructure PR remediation (`propose_terraform_fix_pr`).

## Repository Layout

```text
.
├── .github/workflows/mcp-heal.yml
├── azure-pipelines.yml
├── mcp-server.js
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   └── architecture-pipeline-flow.svg
└── tests/
    └── test-mcp-heal.js
```

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

## Prerequisites

- **Node.js** `20+` (no external npm packages required)

## Step-by-Step Execution Guide

1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/mcp-self-healing-pipeline-agent.git
   cd mcp-self-healing-pipeline-agent
   ```

2. **Verify syntax of the MCP server and tests**
   ```bash
   node --check mcp-server.js
   node --check tests/test-mcp-heal.js
   ```

3. **Print the MCP tool catalog manifest**
   ```bash
   node mcp-server.js
   ```
   Verify all four tools (`get_pipeline_logs`, `check_agent_disk`, `prune_docker_cache`, `propose_terraform_fix_pr`) are registered along with their `readOnly` and `requiresApproval` metadata.

4. **Run the automated remediation & approval-gate tests**
   ```bash
   node tests/test-mcp-heal.js
   ```
   Confirms `propose_terraform_fix_pr` returns `PENDING_HUMAN_APPROVAL` unless `humanApproved: true` is explicitly provided.

5. **Invoke individual MCP tools programmatically in Node.js**
   ```bash
   node -e "const m = require('./mcp-server'); console.log(m.invokeTool('check_agent_disk', { simulatedUsedPercent: 91 })); console.log(m.invokeTool('propose_terraform_fix_pr', { humanApproved: false }));"
   ```

6. **CI/CD Verification**
   - Every push/PR runs syntax and test checks automatically in [.github/workflows/mcp-heal.yml](./.github/workflows/mcp-heal.yml) and [azure-pipelines.yml](./azure-pipelines.yml).

## Design Docs
- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)
