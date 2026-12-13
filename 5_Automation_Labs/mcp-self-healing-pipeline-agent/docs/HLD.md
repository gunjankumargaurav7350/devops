# High-Level Design — MCP Self-Healing Pipeline Agent

![Architecture & Pipeline Flow](./architecture-pipeline-flow.svg)

```mermaid
flowchart LR
    ERR["Failed Pipeline / Full Runner Disk"] --> AGT["Diagnostic Agent"]
    AGT -->|"MCP Read Tools"| MCP["MCP Tool Server"]
    MCP -->|"prune_docker_cache (Safe)"| HEAL["Self-Heal & Retry Job"]
    MCP -->|"propose_terraform_fix_pr"| GATE{"Human Approved?"}
    GATE -- "Yes" --> PR["Create Remediation PR"]
```
