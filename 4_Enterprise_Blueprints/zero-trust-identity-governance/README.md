# ?? Enterprise Azure Zero-Trust Security & Identity Governance Engine

[![Zero Trust](https://img.shields.io/badge/Architecture-Zero_Trust-8A2BE2?style=for-the-badge&logo=shieldsdotio&logoColor=white)](https://github.com/gunjankumargaurav7350)
[![Azure Policy](https://img.shields.io/badge/Governance-Azure_Policy_Initiatives-0078D4?style=for-the-badge&logo=microsoftazure&logoColor=white)](https://azure.microsoft.com)
[![Entra ID](https://img.shields.io/badge/Identity-Microsoft_Entra_PIM-00A2FF?style=for-the-badge&logo=microsoft&logoColor=white)](https://entra.microsoft.com)
[![Author](https://img.shields.io/badge/Architect-Gunjan_Kumar_Gaurav-0A0E27?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/gunjan-gaurav)

Production-hardened **Zero-Trust Security & Governance Framework** for Microsoft Azure, automating **Privileged Identity Management (PIM)**, policy-as-code initiatives, key rotation, and compliance auditing.

---

## Step-by-Step Execution Guide

### Prerequisites
- **Terraform** `>= 1.5.0`
- **Azure CLI** (`az`) logged into a tenant with Policy & Entra ID PIM permissions
- **PowerShell** `7+` / `5.1` for [scripts/audit-pim-elevations.ps1](./scripts/audit-pim-elevations.ps1)

### Execution Steps
1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/zero-trust-identity-governance.git
   cd zero-trust-identity-governance
   ```
2. **Authenticate with Azure CLI**
   ```bash
   az login
   az account set --subscription "<SUBSCRIPTION_ID>"
   ```
3. **Configure Parent `for_each` maps in `terraform.tfvars`**
   Review [variables.tf](./variables.tf) and define `governance_baselines` (policy subscription batches) and `pim_role_batches` (eligible role assignments) for your tenant.
4. **Format, initialize, and validate Parent + Child modules**
   ```bash
   terraform fmt -check -recursive
   terraform init -backend=false
   terraform validate
   ```
5. **Plan and apply Zero-Trust governance policies & PIM roles**
   ```bash
   terraform plan -out=tfplan
   terraform apply tfplan
   ```
6. **Audit active PIM elevations**
   ```powershell
   ./scripts/audit-pim-elevations.ps1
   ```
7. **CI/CD & Cleanup**
   - Automated checks run in [.github/workflows/terraform-ci-cd.yml](./.github/workflows/terraform-ci-cd.yml) and [azure-pipelines.yml](./azure-pipelines.yml).
   - Remove test assignments: `terraform destroy`.
---

## ? Zero-Trust Architecture Matrix

```
[ Identity Layer ]  -->  Microsoft Entra ID, Conditional Access (FIDO2 MFA), Just-in-Time PIM Elevation
         |
         v
[ Network Layer ]   -->  Private Endpoints, Hub-Spoke micro-segmentation, Zero Public IP exposure
         |
         v
[ Governance ]      -->  Azure Policy Initiatives enforcing CIS Benchmark & mandatory tagging
         |
         v
[ Data & Secrets ]  -->  Azure Key Vault HSM, Customer-Managed Keys (CMK), automated Event Grid rotation
```

---

## ??? Included Governance Modules

1. `entra-pim`: Timebound eligible role assignments with mandatory justification and manager approval.
2. `azure-policy-initiatives`: Custom Azure Policy initiative bundling CIS Microsoft Azure Foundations controls.
3. `conditional-access`: Infrastructure as code templates for zero-trust access baselines.
4. `key-vault-governance`: Automated secret and HSM key expiration and event-driven rotation.

---

## ?? Author & Inquiries

**Gunjan Kumar Gaurav**  
*Cloud and DevOps Engineer | Azure Solutions Architect Expert (AZ-305)*  
LinkedIn: [linkedin.com/in/gunjan-gaurav](https://www.linkedin.com/in/gunjan-gaurav) | Email: `gunjankumargaurav7@gmail.com`
