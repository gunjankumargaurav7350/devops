# High-Level Design — End-to-End 10-Stage Monolithic Application CI/CD Blueprint

## Overview
Complete end-to-end 10-stage Monolithic delivery blueprint orchestrating Git Branching -> SAST -> Azure Artifacts Tagging -> Dev -> Gate -> QA -> Functional Tests -> Prod Approval -> Prod Deploy -> Leadership Notification.

![Architecture and Pipeline Flow](./architecture-pipeline-flow.svg)

## Delivery & Control Objectives (E2E Pipeline)
- **Stage Focus:** E2E Pipeline of the enterprise Monolithic Application release pipeline.
- **Pipeline Governance:** Dual CI/CD definitions covering both **Azure DevOps** (`azure-pipelines.yml`) and **GitHub Actions** (`.github/workflows/ci.yml`).
- **Modular Infrastructure:** Root `terraform/` composition instantiates child modules under `terraform/modules/` via `for_each = var.environments`.

## End-to-End Flow

```mermaid
flowchart LR
    A["Git + SAST + Tag"] --> B["Dev + Promo Gate"]
    B --> C["QA + Func Tests"]
    C --> D["CAB + Blue/Green"]
    D --> E["Leadership Mail"]
```
