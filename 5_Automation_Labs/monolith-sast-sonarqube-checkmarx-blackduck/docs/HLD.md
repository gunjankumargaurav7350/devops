# High-Level Design — Monolith SAST & SCA Gates (SonarQube, Checkmarx, Black Duck)

## Overview
Unified SAST and Open-Source SCA quality gate combining SonarQube code quality, Checkmarx static analysis, and Black Duck license/CVE thresholds before artifact packaging.

![Architecture and Pipeline Flow](./architecture-pipeline-flow.svg)

## Delivery & Control Objectives (Stage 2)
- **Stage Focus:** Stage 2 of the enterprise Monolithic Application release pipeline.
- **Pipeline Governance:** Dual CI/CD definitions covering both **Azure DevOps** (`azure-pipelines.yml`) and **GitHub Actions** (`.github/workflows/ci.yml`).
- **Modular Infrastructure:** Root `terraform/` composition instantiates child modules under `terraform/modules/` via `for_each = var.environments`.

## End-to-End Flow

```mermaid
flowchart LR
    A["Build Monolith"] --> B["Code Quality Gate"]
    B --> C["SAST Deep Scan"]
    C --> D["SCA & License"]
    D --> E["Signed Report"]
```
