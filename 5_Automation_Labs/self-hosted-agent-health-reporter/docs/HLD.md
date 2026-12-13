# High-Level Design — Agent Health Reporter

![Architecture & Pipeline Flow](./architecture-pipeline-flow.svg)

```mermaid
flowchart LR
    AGENT["Self-Hosted Build Agents"] --> COL["Get-AgentHealthReport.ps1 / agent-disk-check.sh"]
    COL --> THR{"Disk Used >= 80% / 90%?"}
    THR -- "<80%" --> OK["HEALTHY"]
    THR -- "80-89%" --> WARN["WARNING Alert"]
    THR -- ">=90%" --> CRIT["CRITICAL Alert (Exit 2)"]
```
