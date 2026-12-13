# High-Level Design — Azure DevOps RBAC Automation

![Architecture & Pipeline Flow](./architecture-pipeline-flow.svg)

```mermaid
flowchart LR
    JSON["config/rbac-matrix.example.json"] --> POL["Guardrail Check (Max 5 Project Admins)"]
    POL --> CLI["Sync-AzDoRbac.ps1 (Azure DevOps CLI)"]
    CLI --> PRJ["Create/Verify Project + Groups + User Memberships"]
```
