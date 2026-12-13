# Functional Test Case Integration & Quality Gate

Executes functional and API regression suites against the deployed QA monolith, parses JUnit XML telemetry, and enforces 100% critical test pass thresholds.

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
│   ├── run-functional-suite.js
│   └── Invoke-FunctionalTestGate.ps1
├── tests/
│   └── run-tests.js
└── terraform/
    ├── modules/
    │   ├── resource_group/
    │   ├── network/
    │   ├── linux_vm/
    │   ├── log_analytics/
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
    S1["QA Ready Signal"] --> S2["API & UI Suite"]
    S2 --> S3["Collect Metrics"]
    S3 --> S4["100% Critical OK"]
    S4 --> S5["Upload Report"]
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
   git clone https://github.com/gunjankumargaurav7350/monolith-functional-test-automation.git
   cd monolith-functional-test-automation
   ```

2. **Run automation unit tests and PowerShell dry-run gate**
   ```powershell
   node tests/run-tests.js
   ./scripts/Invoke-FunctionalTestGate.ps1 -DryRun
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
