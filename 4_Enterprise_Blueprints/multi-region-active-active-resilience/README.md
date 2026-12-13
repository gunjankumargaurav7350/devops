# 🌐 Multi-Region Active-Active High-Availability Architecture

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Azure Front Door](https://img.shields.io/badge/Global_Traffic-Front_Door_Premium-0078D4.svg?logo=microsoftazure)](https://azure.microsoft.com)
[![Cosmos DB](https://img.shields.io/badge/Database-Cosmos_DB_Multi--Master-blue.svg)](https://azure.microsoft.com)
[![SLA](https://img.shields.io/badge/High_Availability-99.999%25_Five_Nines-success.svg)](https://learn.microsoft.com)
[![RTO / RPO](https://img.shields.io/badge/RTO%2FRPO-Near_Zero-brightgreen.svg)](https://www.linkedin.com/in/gunjan-gaurav)

**Global Active-Active Resilience • Anycast Edge Load Balancing • Cosmos DB Multi-Region Multi-Write • Automated Region Evacuation Drills**

[Architecture](#-architecture) • [Failover Automation](#-failover-mechanisms) • [Repository Structure](#-repository-structure)

</div>

---

## 🎯 Executive Overview

For mission-critical enterprise systems, regional cloud outages must not cause downtime. **Multi-Region Active-Active Resilience** was designed and implemented by **Gunjan Kumar Gaurav** to deliver **99.999% SLA (Five Nines)** with near-zero RTO and RPO.

```text
multi-region-active-active-resilience/
├── .github/workflows/terraform-ci-cd.yml
├── azure-pipelines.yml
├── chaos-dr-drills/
│   └── automated_region_evacuation.ps1
├── terraform/
│   ├── main.tf
│   ├── variables.tf
│   ├── outputs.tf
│   └── modules/
│       ├── cosmos_db/
│       └── front_door/
└── README.md
```

---

## Step-by-Step Execution Guide

### Prerequisites
- **Terraform** `>= 1.5.0`
- **Azure CLI** (`az`) & **PowerShell** `7+` / `5.1` (for DR drill script)

### Execution Steps
1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/multi-region-active-active-resilience.git
   cd multi-region-active-active-resilience
   ```
2. **Authenticate with Azure CLI**
   ```bash
   az login
   az account set --subscription "<SUBSCRIPTION_ID>"
   ```
3. **Format, initialize, and validate Parent + Child modules**
   ```bash
   terraform -chdir=terraform fmt -check -recursive
   terraform -chdir=terraform init -backend=false
   terraform -chdir=terraform validate
   ```
4. **Plan & deploy multi-region Front Door + Cosmos DB**
   ```bash
   terraform -chdir=terraform plan -out=tfplan
   terraform -chdir=terraform apply tfplan
   ```
5. **Run automated regional evacuation DR drill**
   ```powershell
   ./chaos-dr-drills/automated_region_evacuation.ps1
   ```
6. **CI/CD & Teardown**
   - CI checks: [.github/workflows/terraform-ci-cd.yml](./.github/workflows/terraform-ci-cd.yml) and [azure-pipelines.yml](./azure-pipelines.yml).
   - Cleanup: `terraform -chdir=terraform destroy`.
---

## 👤 Architect & Author

**Gunjan Kumar Gaurav**  
*Cloud and DevOps Engineer*  
[LinkedIn](https://www.linkedin.com/in/gunjan-gaurav) • [GitHub](https://github.com/gunjankumargaurav7350) • Email: `gunjankumargaurav7@gmail.com`
