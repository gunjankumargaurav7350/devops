# High-Level Design — CI/CD Pipeline Metrics Dashboard

![Architecture & Pipeline Flow](./architecture-pipeline-flow.svg)

```mermaid
flowchart LR
    API["GitHub / AzDO Run History"] --> GEN["build-dashboard.js"]
    GEN --> KPI["Success %, Failed Count, Avg Duration"]
    KPI --> HTML["Static dist/index.html (Pages / Artifact)"]
```
