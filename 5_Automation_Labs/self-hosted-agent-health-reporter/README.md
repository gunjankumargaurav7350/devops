# Self-Hosted Build Agent Health & Disk Utilization Reporter

Cross-platform health and disk utilization checker for self-hosted **Azure DevOps** agents and **GitHub Actions** runners. Evaluates mounted filesystems against warning (`80%`) and critical (`90%`) saturation thresholds on Windows and Linux.

## Repository Layout

```text
.
├── .github/workflows/agent-health.yml
├── azure-pipelines.yml
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   └── architecture-pipeline-flow.svg
└── scripts/
    ├── Get-AgentHealthReport.ps1
    └── agent-disk-check.sh
```

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

## Prerequisites

- **Windows runners:** PowerShell `7+` or Windows PowerShell `5.1`
- **Linux / macOS runners:** Bash `4+` and coreutils (`df`, `awk`)

## Step-by-Step Execution Guide

1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/self-hosted-agent-health-reporter.git
   cd self-hosted-agent-health-reporter
   ```

2. **Check script syntax**
   ```bash
   bash -n scripts/agent-disk-check.sh
   ```

3. **Run Windows / PowerShell health check in Dry-Run mode (reports without failing builds)**
   ```powershell
   ./scripts/Get-AgentHealthReport.ps1 -WarnThresholdPct 80 -CritThresholdPct 90 -DryRun
   ```

4. **Run Windows / PowerShell health check Live (returns non-zero / alerts on threshold breach)**
   ```powershell
   ./scripts/Get-AgentHealthReport.ps1 -WarnThresholdPct 80 -CritThresholdPct 90
   ```

5. **Run Linux / macOS disk check on Bash self-hosted agents**
   ```bash
   chmod +x scripts/agent-disk-check.sh
   WARN=80 ./scripts/agent-disk-check.sh
   ```

6. **Schedule across self-hosted runner pools via CI/CD**
   - **GitHub Actions:** Trigger or schedule [.github/workflows/agent-health.yml](./.github/workflows/agent-health.yml).
   - **Azure DevOps:** Target your self-hosted agent pool inside [azure-pipelines.yml](./azure-pipelines.yml).

## Design Docs
- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)
