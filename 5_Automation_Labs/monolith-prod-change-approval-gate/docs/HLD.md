# High-Level Design — Manual Approval to Production Stage (CAB Governance)

## Overview
Validates QA test sign-off, zero critical SAST issues, release freeze windows, and two-person Change Advisory Board (CAB) approval before production rollout.

![Architecture and Pipeline Flow](./architecture-pipeline-flow.svg)

## Delivery & Control Objectives (Stage 8)
- **Stage Focus:** Stage 8 of the enterprise Monolithic Application release pipeline.
- **Pipeline Governance:** Dual CI/CD definitions covering both **Azure DevOps** (`azure-pipelines.yml`) and **GitHub Actions** (`.github/workflows/ci.yml`).
- **Modular Infrastructure:** Root `terraform/` composition instantiates child modules under `terraform/modules/` via `for_each = var.environments`.

## End-to-End Flow

```mermaid
flowchart LR
    A["QA + SAST Bundle"] --> B["Window Check"]
    B --> C["Dual Approvers"]
    C --> D["Record Sign-off"]
    D --> E["Prod Authorized"]
```
