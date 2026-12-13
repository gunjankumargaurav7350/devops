# High-Level Design — Unified DevOps & Cloud Engineering Monorepo

## Overview
This repository (`devops`) consolidates all personal DevOps playbooks, enterprise Azure Landing Zone / DevSecOps blueprints, and modular Terraform & monolith automation labs into a single searchable monorepo while keeping individual repositories intact.

![Unified Monorepo Architecture](./architecture-monorepo-flow.svg)

## Layer Structure
1. **Core Playbooks (`0_Linux`, `0_Microsoft_Azure`, `1_Terraform`, `2_Docker`, `3_Kubernetes`, `AIOps`):** Hands-on CLI commands, CIDR tables, modular Terraform exercises, Docker/K8s manifests, and AIOps references.
2. **Enterprise Blueprints (`4_Enterprise_Blueprints/`):** 18 enterprise Azure architecture, Hub-Spoke networking, DevSecOps, FinOps, Zero-Trust, observability, and SRE agent stacks.
3. **Automation Labs (`5_Automation_Labs/`):** 34 modular Parent-Child Terraform (`for_each`) labs including the 11-stage Monolithic Application CI/CD suite, GitFlow delivery, state-unlock recovery, provider governance, and pipeline reporting.
4. **Automated Inventory & Health (`docs/repo-health-status.md`):** Updated 3x daily by GitHub Actions cron running `scripts/update-health-report.js`.
