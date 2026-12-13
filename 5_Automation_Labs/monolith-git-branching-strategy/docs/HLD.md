# High-Level Design — Monolith Git-Based Branching Strategy & Release Train

## Overview
Release-train and hotfix Git branching enforcement for monolithic application codebases with PR policy gates and multi-environment Terraform wiring.

![Architecture and Pipeline Flow](./architecture-pipeline-flow.svg)

## Delivery & Control Objectives (Stage 1)
- **Stage Focus:** Stage 1 of the enterprise Monolithic Application release pipeline.
- **Pipeline Governance:** Dual CI/CD definitions covering both **Azure DevOps** (`azure-pipelines.yml`) and **GitHub Actions** (`.github/workflows/ci.yml`).
- **Modular Infrastructure:** Root `terraform/` composition instantiates child modules under `terraform/modules/` via `for_each = var.environments`.

## End-to-End Flow

```mermaid
flowchart LR
    A["feature/*"] --> B["Review & Build"]
    B --> C["develop"]
    C --> D["release/vX.Y"]
    D --> E["main + hotfix/*"]
```
