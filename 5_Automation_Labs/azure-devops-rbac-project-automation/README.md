# Azure DevOps Project, Group, User & RBAC Automation

Declarative identity-as-code automation for **Azure DevOps**: reconciles projects, custom security groups, user memberships, and least-privilege repository/pipeline RBAC bindings from a single versioned JSON matrix.

## Repository Layout

```text
.
├── .github/workflows/rbac-sync.yml
├── azure-pipelines.yml
├── config/
│   └── rbac-matrix.example.json
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   └── architecture-pipeline-flow.svg
└── scripts/
    └── Sync-AzDoRbac.ps1
```

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

## Prerequisites

- **PowerShell** `7+` (or Windows PowerShell `5.1`)
- **Azure CLI** (`az`) with the `azure-devops` extension (`az extension add --name azure-devops`) for live execution
- **Azure DevOps PAT** with *Project and Team (Read, write, & manage)* and *Graph (Read & manage)* scopes

## Step-by-Step Execution Guide

1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/azure-devops-rbac-project-automation.git
   cd azure-devops-rbac-project-automation
   ```

2. **Review and customize the RBAC matrix**
   Copy or edit [config/rbac-matrix.example.json](./config/rbac-matrix.example.json) with your organization URL, Azure DevOps project names, group descriptors, user UPNs, and target permissions.

3. **Validate the JSON schema**
   ```powershell
   Get-Content ./config/rbac-matrix.example.json -Raw | ConvertFrom-Json | Out-Null
   ```

4. **Preview all planned changes in Dry-Run mode (safe offline run)**
   ```powershell
   ./scripts/Sync-AzDoRbac.ps1 -MatrixPath "./config/rbac-matrix.example.json" -DryRun
   ```

5. **Authenticate with Azure DevOps CLI for Live sync**
   ```powershell
   az extension add --name azure-devops
   $env:AZURE_DEVOPS_EXT_PAT = "<your-azdo-pat>"
   az devops configure --defaults organization="https://dev.azure.com/<your-org>"
   ```

6. **Execute Live RBAC reconciliation**
   ```powershell
   ./scripts/Sync-AzDoRbac.ps1 -MatrixPath "./config/rbac-matrix.example.json"
   ```

7. **Run via CI/CD**
   - Workflow: [.github/workflows/rbac-sync.yml](./.github/workflows/rbac-sync.yml)
   - Azure DevOps Pipeline: [azure-pipelines.yml](./azure-pipelines.yml) (store `AZURE_DEVOPS_EXT_PAT` as a secret pipeline variable).

## Design Docs
- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)
