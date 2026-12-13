# High-Level Design — Zero-Downtime Production Monolith Deployment (Blue/Green)

## Overview
Deploys approved monolith packages to the standby Green production slot behind Azure networking, verifies deep health probes, swaps traffic, and rolls back automatically on failure.

![Architecture and Pipeline Flow](./architecture-pipeline-flow.svg)

## Delivery & Control Objectives (Stage 9)
- **Stage Focus:** Stage 9 of the enterprise Monolithic Application release pipeline.
- **Pipeline Governance:** Dual CI/CD definitions covering both **Azure DevOps** (`azure-pipelines.yml`) and **GitHub Actions** (`.github/workflows/ci.yml`).
- **Modular Infrastructure:** Root `terraform/` composition instantiates child modules under `terraform/modules/` via `for_each = var.environments`.

## End-to-End Flow

```mermaid
flowchart LR
    A["Deploy Green"] --> B["Deep Health Probe"]
    B --> C["Route to Green"]
    C --> D["5-Min Error Rate"]
    D --> E["Auto-Rollback Safe"]
```
