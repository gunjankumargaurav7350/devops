# High-Level Design — Automated Git Repo Provisioning

![Architecture & Pipeline Flow](./architecture-pipeline-flow.svg)

```mermaid
flowchart LR
    REQ["Self-Service Repo Request"] --> VAL["Validate Slug (^[a-z0-9-]{3,50}$)"]
    VAL --> API["Create Repo via GitHub / AzDO API"]
    API --> SEED["Seed CODEOWNERS, .gitignore & Starter CI"]
    SEED --> PROT["Enforce main Branch Protection (2 Approvals)"]
```
