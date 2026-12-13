# 🚀 Complete DevOps & Cloud Engineering Playbook

[![Author: Gunjan Kumar Gaurav](https://img.shields.io/badge/Author-Gunjan%20Kumar%20Gaurav-0078D4?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/gunjan-gaurav)
[![GitHub](https://img.shields.io/badge/GitHub-gunjankumargaurav7350-0A0E27?style=for-the-badge&logo=github&logoColor=white)](https://github.com/gunjankumargaurav7350)
[![Azure](https://img.shields.io/badge/Microsoft%20Azure-Solutions%20Architect-0089D6?style=for-the-badge&logo=microsoftazure&logoColor=white)](https://azure.microsoft.com/)
[![Terraform](https://img.shields.io/badge/Terraform-IaC%20Automation-7B42BC?style=for-the-badge&logo=terraform&logoColor=white)](https://www.terraform.io/)
[![Kubernetes](https://img.shields.io/badge/Kubernetes-Orchestration-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white)](https://kubernetes.io/)
[![Docker](https://img.shields.io/badge/Docker-Containers-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![DevSecOps](https://img.shields.io/badge/DevSecOps-Shift--Left%20Security-success?style=for-the-badge)](#devsecops--security-best-practices)

> **Curated & Maintained by**: [Gunjan Kumar Gaurav](https://github.com/gunjankumargaurav7350)  
> **Role**: Cloud and DevOps Engineer | Azure Solutions Architect Expert (AZ-305, AZ-104)  
> **Repository Purpose**: End-to-end production playbooks, hands-on architectural code, command cheat sheets, and security benchmarks across Linux, Azure, Terraform, Docker, Kubernetes, and AIOps.

---

## 📚 Table of Contents

| Section | Focus Area | Contents & Key Modules |
| :--- | :--- | :--- |
| **[0_Linux](./0_Linux)** | **Linux Systems & Admin** | Core Linux Commands, File System Hierarchy, Permissions, Shell Practise Questions. |
| **[0_Microsoft_Azure](./0_Microsoft_Azure)** | **Cloud Architecture** | Azure CLI Mastery, Subscriptions & IAM, CIDR Range Calculator, AWS/Azure/GCP Service Mappings. |
| **[1_Terraform](./1_Terraform)** | **Infrastructure as Code** | Modules (Root/Child), `for_each` & Loops, Output Optimizations, State Recovery, VNet Peering. |
| **[2_Docker](./2_Docker)** | **Containerization** | Container Lifecycle, Dockerfile Optimization, Container Hardening, Image Scans. |
| **[3_Kubernetes](./3_Kubernetes)** | **Cloud-Native K8s** | Pod Specs, Inter-Pod Communication, Ephemeral Storage, Declarative YAML Architecture. |
| **[AIOps](./AIOps)** | **AI-Augmented Cloud** | FastMCP, Gemini CLI Integration, Autonomous SRE Workflows & Troubleshooting. |
| **[4_Enterprise_Blueprints](./4_Enterprise_Blueprints)** | **18 Enterprise Blueprints** | Azure Landing Zone, Hub-Spoke, DevSecOps, FinOps, Zero-Trust, Observability & SRE Agents. |
| **[5_Automation_Labs](./5_Automation_Labs)** | **34 Automation & CI/CD Labs** | 11 Monolithic App CI/CD Stages, GitFlow, State Unlock, TFLint, Infracost, Backstage IDP. |
| **[6_Engineering_Journal](./6_Engineering_Journal)** | **2026 Engineering Log** | Monthly DevOps journals + 3x daily automated workflow (`daily-traffic.yml`). |
| **[docs/](./docs)** | **Monorepo Architecture** | [`HLD.md`](./docs/HLD.md), [`LLD.md`](./docs/LLD.md), and [Architecture Diagram](./docs/architecture-monorepo-flow.svg). |
| **[DevSecOps Framework](#devsecops--security-best-practices)** | **Security & Compliance** | Shift-Left Quality Gates (SAST, DAST, SCA, IaC), Secret Governance, CIS Benchmarks. |

![Unified Monorepo Architecture](./docs/architecture-monorepo-flow.svg)

---

## 🛡️ DevSecOps & Security Best Practices

#### This is for my reference to quickly understand devsecops best practises

monitor the pipeline for security issues
use container security checks


##### Scan git repositories for finding potential credentials leakage.
- gittyleaks, prettier, coveralls


##### SCA (Software Composition Analysis)
- process of automating application security for managing third-party and open-source components of the codebase. 
- helps prevent Supply-chain attacks
finding connected weak points to enter into system
- tools - retirejs, snyk, blackduck

##### SAST (Static Application Security Test)
-  part of a Code Review (white-box testing) and debugging that is done by examining the code without executing the program.
- codeql, sonarcube

##### IaC Scanning (Scanning Terraform, HelmChart code to find misconfiguration)

##### container scanning:
- docker lint syntax check
- dependency checks
- OS check
- Security profiles
- smoke test
- tools - trivy, aquasec vulnerability/misconfiguration scanner for containers 

##### container hardening:
- use only trusted base images
- apply security patches
- implement principle of least privileged access - restricting root access
- enable resource limitation - to prevent resource exhaustion attacks
- use image vulnerability scanning
- Employ Secure Network Configuration   - container network segmentation and isolation. 

##### IAST (Interactive Application Security Testing)
- example s3 bucket created with public read access is detected
- tools:
-- checkov: Prevent cloud misconfigurations during build-time
-- tflint: terraform linter
-- tfsec: security scan for tf code
-- trivy: built-in policies to detect configuration issues


##### API Security


##### DAST (Dynamic Application Security Test)
- DAST is a “Black-Box” testing technique that can find security vulnerabilities and weaknesses in a running application by injecting malicious payloads to identify potential flaws that allow for attacks like SQL injections or cross-site scripting (XSS), etc.
- tools:
- owasp nettacker - Automated information gathering and vulnerability scanner with API and Web UI.

- sed attack proxy - security scanning
- Acunetix

##### CNAPP (Cloud Native Application Protection)

##### Infrastructure scanning

##### Continuous Scanning from other tools

##### Compliance check
- Venta security tool is used for SOC2 compliance check
- example: - storage account has public access
- example2:  no alerts/ metrics are configured for virtual machines or storage accounts

----

#### Detailed documentation from OWASP: https://github.com/OWASP/DevSecOpsGuideline

----

#### some examples of secutity checks 
| Area | Status | Notes |
|------|--------|-------|
| Secret Management | ✅ Mostly good | Key Vault used, but passwords leaked into env vars |
| Network Security | ⚠️ Partial | NSGs + private subnets exist, but Key Vault network rules are off |
| Encryption in Transit | ⚠️ Partial | TLS 1.2 on Redis, but non-SSL port is open; Grafana DB uses no SSL |
| CI/CD Security Gates | ❌ Disabled | Checkov and lint triggers are commented out |
| Observability / Alerting | ✅ Good | Log Analytics, App Insights, PagerDuty, metric + log alerts all wired up |
| Backup & Recovery | ✅ Good | Geo-redundant backup, point-in-time restore, prevent_destroy in place |
| Least Privilege (IAM) | ⚠️ Partial | EventHub rules are correct; Service Principal role scope is broad |
| WAF / DDoS Protection | ❌ Missing | WAF policy commented out; no DDoS plan on VNet |
| Secret Rotation | ⚠️ Partial | App secret rotation exists; SP secret causes constant drift |
| Tagging / Governance | ✅ Good | Tags consistently applied across all resources |


### 1. Secrets Stored in Key Vault
Most credentials (PostgreSQL passwords, PagerDuty keys, OAuth client secrets, Keycloak secrets) are read from Azure Key Vault using `data.azurerm_key_vault_secret.*`. This is the right approach — secrets never live in code.

### 2. Key Vault Hardening -Key Vaults
- `purge_protection_enabled` — prevents accidental or malicious permanent deletion
- `soft_delete_retention_days` — gives you a recovery window
- `enabled_for_disk_encryption` — allows Azure Disk Encryption to use the vault

### 3. Private Networking for Databases
PostgreSQL is deployed inside a private subnet with a private DNS zone. Public access is controlled by `var.postgres_public_network_access_enabled` (configurable). This stops the database from being exposed to the open internet.

### 4. Network Segmentation (Subnets + NSGs)
- Dedicated subnets for ACA public and private environments
- NSGs (Network Security Groups) attached to each subnet
- NAT Gateway for outbound traffic (so internal services don't need public IPs)
- Service endpoints for Key Vault, Storage, EventHub, etc.

### 5. TLS Enforcement on Redis
The active Redis configuration sets `minimum_tls_version = "1.2"` — this prevents old, insecure TLS connections.

### 6. Observability Stack
You have a solid monitoring setup:
- Log Analytics Workspace + Application Insights linked to container app environments
- Diagnostic settings forwarding all container app logs
- Metric alerts (`alert_metric`), log query alerts (`log_alert`), and activity log alerts
- PagerDuty and Grafana integrated for on-call and dashboards

### 7. Backup & Disaster Recovery
- PostgreSQL has `geo_redundant_backup_enabled` and `backup_retention_days`
- Point-in-time restore (`PointInTimeRestore`) and Geo-restore (`GeoRestore`) modes are configured
- `lifecycle { prevent_destroy = true }` on the PostgreSQL server protects against accidental `terraform destroy`

### 8. Least Privilege on EventHub
EventHub has separate authorization rules: one for `listen` only and one for `send` only. Applications only get the permission they need — not both.

### 9. App Registration Secret Rotation
The `app_reg` module uses `time_rotating` with a 365-day window, which forces secret renewal automatically.

### 10. CI/CD Pipeline Exists
GitHub Actions workflows exist for:
- Terraform format checking (`terraform fmt`)
- Terraform validation (`terraform validate`)
- Checkov security scanning
- Version bump enforcement on PRs

### 11. Zone Redundancy
ACA environments use `zone_redundancy_enabled`, which spreads workloads across Azure availability zones for higher resilience.

----

## Steps to be followed in nut shell

### Pre Commit -

- Secrets management
- Linting code
- Repository hardening


### Build
- SCA - to prevent any vulnerable libraries pushed to live environment
- SAST - white box testing - debug without execution
- Container Security
- IaC Security


### Test
- IAST
- DAST - black box testing
- MAST
- API Security

### Release


### Deploy

---

## 📦 Consolidated Projects & Labs Directory

### 1. Enterprise Blueprints (`4_Enterprise_Blueprints/` — 18 Projects)
`Azure-Landing-Zone-Terraform` · `azure-devops-enterprise-landing-zone` · `azure-terraform-enterprise-modules` · `terraform-azure-modules` · `azure-devsecops-pipeline` · `devsecops-pipeline-framework` · `enterprise-azure-devsecops-platform` · `azure-peering-private-endpoint` · `azure-observability-as-code` · `cloud-finops-sentinel` · `multi-region-active-active-resilience` · `zero-trust-identity-governance` · `zero-trust-kubernetes-gitops` · `supply-chain-security-sbom-cosign` · `azure-microservices-eventdriven-platform` · `azure-legacy-monolith-migration-accelerator` · `agentic-ai-terraform-reviewer` · `ai-cloud-sre-mcp-agent`

### 2. Automation Labs & Monolith CI/CD (`5_Automation_Labs/` — 34 Projects)
- **Monolith Delivery Suite (11):** `monolith-git-branching-strategy` · `monolith-sast-sonarqube-checkmarx-blackduck` · `monolith-azure-artifact-version-tagging` · `monolith-dev-environment-deployment` · `monolith-manual-approval-gate-promotion` · `monolith-qa-stage-deployment` · `monolith-functional-test-automation` · `monolith-prod-change-approval-gate` · `monolith-production-bluegreen-deployment` · `monolith-leadership-release-email-notifier` · `monolith-enterprise-end-to-end-cicd`
- **Terraform, DevSecOps & Platform Labs (23):** `azure-gitflow-branching-delivery` · `terraform-drift-and-state-unlock-automation` · `terraform-provider-versioning-automation` · `terraform-linting-tflint-automation` · `terraform-vulnerability-scan-tfsec` · `terraform-finops-infracost-automation` · `devsecops-secret-detection-gitleaks-trufflehog` · `azure-resource-creation-email-notifier` · `azure-platform-engineering-idp` · `azure-subscription-onboarding-offboarding` · `azure-enterprise-backup-automation` · `azure-devops-pat-expiry-monitor` · `azure-devops-rbac-project-automation` · `azure-secret-expiry-escalation-helix` · `azure-spn-expiry-notifier` · `ai-agent-pr-reviewer-automation` · `cicd-pipeline-metrics-dashboard` · `git-automated-repo-provisioning` · `git-pr-weekly-analytics-reporter` · `mcp-self-healing-pipeline-agent` · `pipeline-failure-rca-servicenow` · `pipeline-timeout-parallel-guard` · `self-hosted-agent-health-reporter`

### 3. Daily Engineering Journal & Automated Traffic (`6_Engineering_Journal/`)
Automated check-ins run 3x daily (`09:00`, `14:45`, `20:15 IST`) via [`.github/workflows/daily-traffic.yml`](./.github/workflows/daily-traffic.yml) using [`6_Engineering_Journal/scripts/daily-pulse.js`](./6_Engineering_Journal/scripts/daily-pulse.js).

---

## 👤 Author & Lead Maintainer

**Gunjan Kumar Gaurav**  
Cloud and DevOps Engineer  
- 💼 [LinkedIn Profile](https://www.linkedin.com/in/gunjan-gaurav)  
- 🐙 [GitHub Profile](https://github.com/gunjankumargaurav7350)  
- 📧 [Email](mailto:gunjankumargaurav7@gmail.com)  
- 🏆 Certifications: Microsoft Certified Azure Solutions Architect Expert (AZ-305) & Azure Administrator Associate (AZ-104)

---

## 📄 License
This repository is open-sourced under the [MIT License](LICENSE).
