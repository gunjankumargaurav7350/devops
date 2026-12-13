# High-Level Design — Manual Approval Stage & Controlled Release Promotion Gate

## Overview
Enforces human release-owner approval, Dev health sign-off, SAST audit verification, and change-ticket linkage before promoting artifacts beyond Dev.

![Architecture and Pipeline Flow](./architecture-pipeline-flow.svg)

## Delivery & Control Objectives (Stage 5)
- **Stage Focus:** Stage 5 of the enterprise Monolithic Application release pipeline.
- **Pipeline Governance:** Dual CI/CD definitions covering both **Azure DevOps** (`azure-pipelines.yml`) and **GitHub Actions** (`.github/workflows/ci.yml`).
- **Modular Infrastructure:** Root `terraform/` composition instantiates child modules under `terraform/modules/` via `for_each = var.environments`.

## End-to-End Flow

```mermaid
flowchart LR
    A["Dev + SAST Status"] --> B["Change ID Check"]
    B --> C["Manual Approver"]
    C --> D["Log Analytics"]
    D --> E["Release Unlocked"]
```
