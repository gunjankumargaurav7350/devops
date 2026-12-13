# High-Level Design — Deploy Monolith Release Candidate to QA Stage

## Overview
Deploys immutable version-tagged monolith artifacts into an isolated Azure QA network, validates schema pre-checks, and readies the instance for functional testing.

![Architecture and Pipeline Flow](./architecture-pipeline-flow.svg)

## Delivery & Control Objectives (Stage 6)
- **Stage Focus:** Stage 6 of the enterprise Monolithic Application release pipeline.
- **Pipeline Governance:** Dual CI/CD definitions covering both **Azure DevOps** (`azure-pipelines.yml`) and **GitHub Actions** (`.github/workflows/ci.yml`).
- **Modular Infrastructure:** Root `terraform/` composition instantiates child modules under `terraform/modules/` via `for_each = var.environments`.

## End-to-End Flow

```mermaid
flowchart LR
    A["Azure Artifacts"] --> B["Schema Verify"]
    B --> C["Isolated QA VNet"]
    C --> D["Warmup & Probe"]
    D --> E["Trigger QA Suite"]
```
