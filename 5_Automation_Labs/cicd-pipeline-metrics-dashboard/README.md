# CI/CD Pipeline DORA & KPI Metrics Dashboard

Aggregates pipeline run telemetry into a standalone static HTML dashboard showing total builds, deployment success rate, failure volume, and mean build duration—deployable directly to GitHub Pages or Azure Static Web Apps.

## Repository Layout

```text
.
├── .github/workflows/dashboard.yml
├── azure-pipelines.yml
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   └── architecture-pipeline-flow.svg
├── scripts/
│   └── build-dashboard.js
└── tests/
    ├── sample-runs.json
    └── test-dashboard.js
```

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

## Prerequisites

- **Node.js** `20+`

## Step-by-Step Execution Guide

1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/cicd-pipeline-metrics-dashboard.git
   cd cicd-pipeline-metrics-dashboard
   ```

2. **Check syntax and run dashboard generator unit tests**
   ```bash
   node --check scripts/build-dashboard.js
   node tests/test-dashboard.js
   ```

3. **Generate the HTML dashboard from sample telemetry**
   ```bash
   node scripts/build-dashboard.js tests/sample-runs.json dist
   ```
   Output is written to `dist/index.html` (and KPI summary metrics JSON).

4. **Preview the generated dashboard locally in your browser**
   ```powershell
   Start-Process ./dist/index.html
   ```
   *(On macOS/Linux: `open dist/index.html` or `xdg-open dist/index.html`.)*

5. **Generate from live GitHub / Azure DevOps run exports**
   Export your workflow runs into the JSON schema used by [tests/sample-runs.json](./tests/sample-runs.json) and pass that path as the first argument to `node scripts/build-dashboard.js <your-runs.json> dist`.

6. **Publish via CI/CD**
   - [.github/workflows/dashboard.yml](./.github/workflows/dashboard.yml) validates and builds the dashboard artifact on every push; [azure-pipelines.yml](./azure-pipelines.yml) runs the Azure DevOps equivalent.

## Design Docs
- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)
