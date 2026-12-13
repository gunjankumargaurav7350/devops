# High-Level Design — Automated Monolith Deployment to Dev Environment

## Overview
Fetches tagged monolith packages from Azure Artifacts, applies Dev configuration transforms, performs atomic release symlink rotation, and validates /health endpoints.

![Architecture and Pipeline Flow](./architecture-pipeline-flow.svg)

## Delivery & Control Objectives (Stage 4)
- **Stage Focus:** Stage 4 of the enterprise Monolithic Application release pipeline.
- **Pipeline Governance:** Dual CI/CD definitions covering both **Azure DevOps** (`azure-pipelines.yml`) and **GitHub Actions** (`.github/workflows/ci.yml`).
- **Modular Infrastructure:** Root `terraform/` composition instantiates child modules under `terraform/modules/` via `for_each = var.environments`.

## End-to-End Flow

```mermaid
flowchart LR
    A["Azure Artifacts"] --> B["Dev Transform"]
    B --> C["Atomic Swap"]
    C --> D["GET /health"]
    D --> E["Notify Team"]
```
