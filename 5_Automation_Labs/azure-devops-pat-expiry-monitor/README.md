# Azure DevOps PAT Expiry & Scope Compliance Monitor

Monitors Personal Access Tokens (PATs) across **Azure DevOps** organizations and GitHub automation accounts for upcoming expiration (configurable `-WarnDays`, default `14`) and flags overly broad `full_access` scopes.

## Repository Layout

```text
.
├── .github/workflows/pat-monitor.yml
├── azure-pipelines.yml
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   └── architecture-pipeline-flow.svg
├── scripts/
│   ├── Monitor-PatExpiry.ps1
│   └── check-pat-expiry.js
└── tests/
    ├── sample-pats.json
    └── test-pat.js
```

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

## Prerequisites

- **Node.js** `20+`
- **PowerShell** `7+` (or Windows PowerShell `5.1`)

## Step-by-Step Execution Guide

1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/azure-devops-pat-expiry-monitor.git
   cd azure-devops-pat-expiry-monitor
   ```

2. **Verify syntax and run unit tests**
   ```bash
   node --check scripts/check-pat-expiry.js
   node tests/test-pat.js
   ```

3. **Evaluate sample PAT inventory directly with Node.js**
   ```bash
   node scripts/check-pat-expiry.js tests/sample-pats.json 2026-12-05T09:00:00Z
   ```

4. **Run the compliance monitor in Dry-Run mode**
   ```powershell
   ./scripts/Monitor-PatExpiry.ps1 -SamplePath "./tests/sample-pats.json" -WarnDays 14 -DryRun
   ```

5. **Run against a Live PAT inventory**
   Replace `tests/sample-pats.json` with your exported Azure DevOps PAT lifecycle API JSON (`_apis/tokens/pats?api-version=7.1-preview.1`) and run without `-DryRun`:
   ```powershell
   ./scripts/Monitor-PatExpiry.ps1 -SamplePath "./live-pats.json" -WarnDays 14
   ```

6. **Schedule in CI/CD**
   - Triggered automatically by [.github/workflows/pat-monitor.yml](./.github/workflows/pat-monitor.yml) and [azure-pipelines.yml](./azure-pipelines.yml).

## Design Docs
- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)
