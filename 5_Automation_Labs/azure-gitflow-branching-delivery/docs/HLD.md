# High-Level Design — Git Flow Multi-Environment Delivery

## Overview
Implements the **Git Flow Branching Strategy** across **Azure Repos / GitHub** paired with modular **Parent + Child Terraform (`for_each`)** infrastructure so `develop`, `release/*`, and `main` map cleanly to isolated **Dev**, **QA**, and **Prod** virtual machine stacks.

![Git Flow Architecture & Pipeline Flow](./architecture-pipeline-flow.svg)

## Branching & Promotion Model
1. **Long-Lived Branches:**
   - `main`: Production-ready release baseline triggering `prod-pipeline` -> **Prod VM** (End Users).
   - `develop`: Integration branch triggering `dev-pipeline` -> **Dev VM** (Developers).
2. **Supporting Branches:**
   - `feature/*` (e.g., `feature/checkout`, `feature/accounts`): Branched from `develop`, validated via PR gates (**SonarQube**, **Security Scan**, **Terraform Validate**), merged back into `develop`.
   - `release/*` (e.g., `release/1.0`, `release1.2`): Cut from `develop` for stabilization; triggers `qa-pipeline` -> **QA VM** (Testing Team), then merges to `main` and `develop`.
   - `hotfix/*` (e.g., `hotfix/1`): Branched to patch production/release issues; validated via PR back into `release/*`, `main`, and `develop`.

## Parent & Child Terraform Architecture (`for_each`)
The root `terraform/` composition calls child modules using `for_each = var.environments`, passing typed environment definitions from `env/dev.tfvars`, `env/qa.tfvars`, and `env/prod.tfvars`.

```mermaid
flowchart LR
    P["Parent (terraform/)"] -->|"for_each = var.environments"| RG["modules/resource_group"]
    P -->|"for_each = var.environments"| NET["modules/network"]
    P -->|"for_each = var.environments"| VM["modules/linux_vm (Standard_D2s_v4, Jammy 22.04 Gen2)"]
```
