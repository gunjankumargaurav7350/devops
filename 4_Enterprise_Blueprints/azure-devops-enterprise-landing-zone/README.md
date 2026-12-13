# 🏛️ Azure DevOps Enterprise Landing Zone Delivery Pipelines

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Azure DevOps](https://img.shields.io/badge/CI%2FCD-Azure_Pipelines-0078D7.svg?logo=azuredevops)](https://dev.azure.com/)
[![Terraform](https://img.shields.io/badge/IaC-Terraform_1.5+-623CE4.svg?logo=terraform)](https://www.terraform.io/)
[![Cloud Adoption Framework](https://img.shields.io/badge/Architecture-Microsoft_CAF-0078D4.svg)](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/)
[![Security: OIDC](https://img.shields.io/badge/Security-OIDC_Workload_Federation-success.svg)](https://learn.microsoft.com/)

**End-to-End Enterprise Landing Zone Delivery Engine • Workload Identity OIDC Federation • Multi-Stage Environments • Architectural Approval Gates**

[Overview](#-executive-overview) • [Pipeline Stages](#-multi-stage-pipeline-architecture) • [CAF Architecture](#-caf-landing-zone-structure) • [Setup](#-oidc-service-connection-setup)

</div>

---

## 🎯 Executive Overview

Deploying Microsoft Cloud Adoption Framework (CAF) Enterprise Landing Zones requires rigorous, audited governance. **Azure DevOps Enterprise Landing Zone** is an automated CI/CD framework engineered by **Gunjan Kumar Gaurav** that replaces brittle personal service principal credentials with **Workload Identity OIDC Federation**.

```text
azure-devops-enterprise-landing-zone/
├── .azure-devops/
│   ├── pipelines/azure-pipelines-landingzone.yml
│   └── templates/
├── .github/workflows/terraform-ci-cd.yml
├── terraform/
│   ├── main.tf
│   ├── variables.tf
│   ├── outputs.tf
│   └── modules/
│       ├── hub_network/
│       └── management_groups/
└── README.md
```

---

## Step-by-Step Execution Guide

### Prerequisites
- **Terraform** `>= 1.5.0`
- **Azure CLI** (`az`) with Management Group & Networking permissions

### Execution Steps
1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/azure-devops-enterprise-landing-zone.git
   cd azure-devops-enterprise-landing-zone
   ```
2. **Authenticate with Azure CLI**
   ```bash
   az login
   az account set --subscription "<SUBSCRIPTION_ID>"
   ```
3. **Format, initialize, and validate Landing Zone modules**
   ```bash
   terraform -chdir=terraform fmt -check -recursive
   terraform -chdir=terraform init -backend=false
   terraform -chdir=terraform validate
   ```
4. **Plan & apply Hub Network and Management Group hierarchy**
   ```bash
   terraform -chdir=terraform plan -out=tfplan
   terraform -chdir=terraform apply tfplan
   ```
5. **Run via Azure DevOps / GitHub Actions**
   - Import [.azure-devops/pipelines/azure-pipelines-landingzone.yml](./.azure-devops/pipelines/azure-pipelines-landingzone.yml) with your OIDC Service Connection, or rely on [.github/workflows/terraform-ci-cd.yml](./.github/workflows/terraform-ci-cd.yml) for PR validation.
6. **Teardown (sandbox/dev)**
   ```bash
   terraform -chdir=terraform destroy
   ```
---

## 👤 Architect & Author

**Gunjan Kumar Gaurav**  
*Cloud and DevOps Engineer*  
[LinkedIn](https://www.linkedin.com/in/gunjan-gaurav) • [GitHub](https://github.com/gunjankumargaurav7350) • Email: `gunjankumargaurav7@gmail.com`
