# High-Level Design — Push Monolith Artifact to Azure Artifacts with Immutable Tag

## Overview
Builds immutable release archives (.zip/.tar.gz), calculates SHA-256 checksums, attaches semantic Git version tags, and pushes versioned packages to Azure Artifacts.

![Architecture and Pipeline Flow](./architecture-pipeline-flow.svg)

## Delivery & Control Objectives (Stage 3)
- **Stage Focus:** Stage 3 of the enterprise Monolithic Application release pipeline.
- **Pipeline Governance:** Dual CI/CD definitions covering both **Azure DevOps** (`azure-pipelines.yml`) and **GitHub Actions** (`.github/workflows/ci.yml`).
- **Modular Infrastructure:** Root `terraform/` composition instantiates child modules under `terraform/modules/` via `for_each = var.environments`.

## End-to-End Flow

```mermaid
flowchart LR
    A["Package Monolith"] --> B["SHA-256 Digest"]
    B --> C["vX.Y.Z+<sha>"]
    C --> D["Universal Push"]
    D --> E["Tagged Release"]
```
