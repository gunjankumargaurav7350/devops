# Low-Level Design — Azure DevOps RBAC Automation

- `config/rbac-matrix.example.json`: Declarative list of projects, visibility, security groups, role bindings, and member UPNs.
- `scripts/Sync-AzDoRbac.ps1`: Enforces admin count cap, creates missing projects via `az devops project create`, and logs group/member reconciliation.

```mermaid
sequenceDiagram
    autonumber
    participant PR as Pull Request
    participant PS as Sync-AzDoRbac.ps1
    participant AZDO as Azure DevOps Org
    PR->>PS: Read rbac-matrix.example.json
    PS->>PS: Enforce Project Administrators <= 5 members
    opt Live Apply
        PS->>AZDO: az devops project show / create + group sync
    end
```
