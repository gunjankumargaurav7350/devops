# Azure Git Flow Branching Strategy & Multi-Environment Delivery

Implements a full **Git Flow** delivery workflow across **Azure DevOps Pipelines** and **GitHub Actions**, driving modular **Parent + Child Terraform (`for_each`)** stacks for isolated **Dev**, **QA**, and **Prod** VMs:

- **Feature Branches (`feature/checkout`, `feature/accounts`):** Merge to `develop` only after PR quality, security, and Terraform validation gates pass.
- **`develop` -> `dev-pipeline`:** Provisions and updates the **Dev VM** using [`terraform/env/dev.tfvars`](./terraform/env/dev.tfvars).
- **`release/*` & `hotfix/*` -> `qa-pipeline`:** Deploys release candidates to the **QA VM** for the **Testing Team**.
- **`main` -> `prod-pipeline`:** Promotes verified releases to the **Prod VM** serving **End Users**.

## Repository Layout

```text
.
├── .azure-devops/
│   ├── dev-pipeline.yml
│   ├── qa-pipeline.yml
│   └── prod-pipeline.yml
├── .github/workflows/
│   ├── pr-sonarqube-security.yml
│   ├── dev-pipeline.yml
│   ├── qa-pipeline.yml
│   └── prod-pipeline.yml
├── azure-pipelines.yml
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   └── architecture-pipeline-flow.svg
├── scripts/
│   ├── Test-GitFlowBranchPolicy.ps1
│   └── validate-gitflow.js
├── tests/
│   └── test-gitflow.js
└── terraform/
    ├── modules/              # Child modules (called via for_each + map)
    │   ├── linux_vm/
    │   ├── network/
    │   └── resource_group/
    ├── env/
    │   ├── dev.tfvars
    │   ├── qa.tfvars
    │   └── prod.tfvars
    ├── main.tf
    ├── outputs.tf
    ├── variables.tf
    └── versions.tf
```

## Architecture & Pipeline Flow

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

```mermaid
flowchart LR
    F["feature/checkout & feature/accounts"] -->|"PR + SonarQube + Security"| D["develop"]
    D -->|"dev-pipeline"| DVM["Dev VM"]
    D --> R["release/1.0 & release1.2"]
    H["hotfix/1"] -->|"PR"| R
    R -->|"qa-pipeline"| QVM["QA VM (Testing Team)"]
    R -->|"Merge PR"| M["main"]
    M -->|"prod-pipeline"| PVM["Prod VM (End Users)"]
```

## Step-by-Step Execution Guide

### Prerequisites
- **Node.js** `20+`
- **Terraform** `>= 1.6.0` & **TFLint**
- **PowerShell** `7+` / `5.1`
- **Azure CLI** (`az`) logged into your subscription (for live plan/apply)

### Execution Steps
1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/azure-gitflow-branching-delivery.git
   cd azure-gitflow-branching-delivery
   ```

2. **Run Git Flow branching rules & pipeline routing unit tests**
   ```bash
   node --check scripts/validate-gitflow.js
   node tests/test-gitflow.js
   ```

3. **Test branch promotion gate in Dry-Run mode**
   ```powershell
   ./scripts/Test-GitFlowBranchPolicy.ps1 -SourceBranch "feature/checkout" -TargetBranch "develop" -DryRun
   ./scripts/Test-GitFlowBranchPolicy.ps1 -SourceBranch "hotfix/1" -TargetBranch "release1.2" -DryRun
   ```

4. **Format, initialize, validate, and lint Parent + Child Terraform modules**
   ```bash
   terraform -chdir=terraform fmt -check -recursive
   terraform -chdir=terraform init -backend=false
   terraform -chdir=terraform validate
   tflint --chdir=terraform
   ```

5. **Authenticate with Azure CLI and deploy any environment using `-var-file`**
   ```bash
   az login
   az account set --subscription "<SUBSCRIPTION_ID>"

   # Example: Dev environment
   terraform -chdir=terraform plan -var-file=env/dev.tfvars -out=dev.tfplan
   terraform -chdir=terraform apply dev.tfplan
   ```
   Switch `env/dev.tfvars` to `env/qa.tfvars` or `env/prod.tfvars` for QA or Production.

6. **Wire CI/CD Pipelines**
   - **GitHub Actions:** Configure `AZURE_CLIENT_ID`, `AZURE_SUBSCRIPTION_ID`, and `AZURE_TENANT_ID` secrets to enable live plans across [`.github/workflows/pr-sonarqube-security.yml`](./.github/workflows/pr-sonarqube-security.yml), [`dev-pipeline.yml`](./.github/workflows/dev-pipeline.yml), [`qa-pipeline.yml`](./.github/workflows/qa-pipeline.yml), and [`prod-pipeline.yml`](./.github/workflows/prod-pipeline.yml).
   - **Azure DevOps:** Register [`azure-pipelines.yml`](./azure-pipelines.yml) as your PR build validation gate and [`.azure-devops/dev-pipeline.yml`](./.azure-devops/dev-pipeline.yml), [`qa-pipeline.yml`](./.azure-devops/qa-pipeline.yml), and [`prod-pipeline.yml`](./.azure-devops/prod-pipeline.yml) per environment.

7. **Teardown (when finished)**
   ```bash
   terraform -chdir=terraform destroy -var-file=env/dev.tfvars
   ```

### Module Layout
`terraform/` acts as the **Parent module**, iterating `for_each = var.environments` over typed maps in `env/*.tfvars` to call child modules under `terraform/modules/` (`resource_group`, `network`, `linux_vm`). Compute nodes default to `Canonical / 0001-com-ubuntu-server-jammy / 22_04-lts-gen2 / latest` on `Standard_D2s_v4`.

## Design Docs
- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)
