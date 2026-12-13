# Pull Request Checker Agent Automation

Automated Pull Request checker combining deterministic DevSecOps diff heuristics (catching hardcoded secrets, public `0.0.0.0/0` security rules, missing Terraform `tags`, and unpinned images) with structured review findings before human approval.

## Repository Layout

```text
.
├── .github/workflows/pr-agent.yml
├── azure-pipelines.yml
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   └── architecture-pipeline-flow.svg
├── scripts/
│   └── pr-agent-reviewer.js
└── tests/
    ├── sample.diff
    └── test-pr-agent.js
```

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

## Prerequisites

- **Node.js** `20+`
- **Git**

## Step-by-Step Execution Guide

1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/ai-agent-pr-reviewer-automation.git
   cd ai-agent-pr-reviewer-automation
   ```

2. **Verify JavaScript syntax**
   ```bash
   node --check scripts/pr-agent-reviewer.js
   node --check tests/test-pr-agent.js
   ```

3. **Run the unit test suite**
   ```bash
   node tests/test-pr-agent.js
   ```

4. **Run the reviewer against the sample diff**
   ```bash
   node scripts/pr-agent-reviewer.js tests/sample.diff
   ```

5. **Run against a live Git diff on your own branch**
   ```bash
   git diff origin/main...HEAD > current-pr.diff
   node scripts/pr-agent-reviewer.js current-pr.diff
   ```
   A non-zero exit or high-severity findings JSON highlights violations to fix before merge.

6. **Enable on Pull Requests via CI/CD**
   - [.github/workflows/pr-agent.yml](./.github/workflows/pr-agent.yml) automatically checks PR diffs on `pull_request` events.
   - [azure-pipelines.yml](./azure-pipelines.yml) provides the equivalent Azure Repos PR validation pipeline.

## Design Docs
- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)
