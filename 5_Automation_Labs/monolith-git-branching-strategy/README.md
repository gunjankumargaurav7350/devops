# Monolith Git-Based Branching Strategy & Release Train

Release-train and hotfix Git branching enforcement for monolithic application codebases with PR policy gates and multi-environment Terraform wiring.

## Repository Layout

```text
.
├── .github/workflows/
│   └── ci.yml
├── azure-pipelines.yml
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   └── architecture-pipeline-flow.svg
├── scripts/
│   ├── validate-branch-policy.js
│   └── Test-MonolithBranchPolicy.ps1
├── tests/
│   └── run-tests.js
└── terraform/
    ├── modules/
    │   ├── resource_group/
    │   ├── network/
    │   ├── linux_vm/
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

![Architecture and Pipeline Flow](./docs/architecture-pipeline-flow.svg)

```mermaid
flowchart LR
    S1["feature/*"] --> S2["Review & Build"]
    S2 --> S3["develop"]
    S3 --> S4["release/vX.Y"]
    S4 --> S5["main + hotfix/*"]
```

## Design Documentation
- **High-Level Design:** [`docs/HLD.md`](./docs/HLD.md)
- **Low-Level Design:** [`docs/LLD.md`](./docs/LLD.md)

## Step-by-Step Execution Guide

### Prerequisites
- **Node.js** `20+`
- **PowerShell** `7+` or `5.1`
- **Terraform** `>= 1.6.0` and **TFLint**
- **Azure CLI** (`az login`) when running live plans or deployments

### Local Execution & Validation
1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/monolith-git-branching-strategy.git
   cd monolith-git-branching-strategy
   ```

2. **Run automation unit tests and PowerShell dry-run gate**
   ```powershell
   node tests/run-tests.js
   ./scripts/Test-MonolithBranchPolicy.ps1 -DryRun
   ```

3. **Validate modular Parent + Child Terraform configuration**
   ```bash
   terraform -chdir=terraform fmt -check -recursive
   terraform -chdir=terraform init -backend=false
   terraform -chdir=terraform validate
   tflint --chdir=terraform
   ```

4. **Plan or apply against a target Azure environment**
   ```bash
   az login
   terraform -chdir=terraform plan -var-file="env/dev.tfvars"
   ```
