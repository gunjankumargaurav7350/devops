# Azure AIOps & Local Ollama LLM Platform

Enterprise AIOps incident triage, local private LLM inference (**Ollama `llama3.2:1b`**), **Postman API test suite**, **Azure Functions**, **Logic Apps**, **Azure Policies**, **PowerShell Runbooks**, dual **Terraform (`for_each` parent-child)** + **Bicep** IaC, and **OWASP DevSecOps** security gates.

## Repository Layout

```text
.
├── .github/workflows/
│   ├── ci.yml
│   └── owasp-devsecops-security.yml
├── bicep/
│   ├── main.bicep
│   └── modules/
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   ├── OWASP-DEVSECOPS-SECURITY.md
│   └── architecture-pipeline-flow.svg
├── functions/
│   ├── function_app.py
│   └── host.json
├── logic_apps/
│   └── incident-escalation-workflow.json
├── policies/
│   ├── deny-public-blob-access.json
│   └── require-aiops-tags.json
├── postman/
│   ├── aiops-ollama-platform.postman_collection.json
│   └── local.postman_environment.json
├── runbooks/
│   └── Invoke-AIOpsRemediation.ps1
├── scripts/
│   └── Test-AIOpsPlatform.ps1
├── src/
│   ├── aiops_api.py
│   └── ollama_client.py
├── terraform/
│   ├── modules/ (resource_group, network, linux_vm, log_analytics, storage_account)
│   ├── env/ (dev.tfvars, prod.tfvars)
│   └── main.tf
└── tests/
    └── test_aiops_platform.py
```

## Architecture & Pipeline Flow

![Architecture Flow](./docs/architecture-pipeline-flow.svg)

- **High-Level Design:** [`docs/HLD.md`](./docs/HLD.md)
- **Low-Level Design:** [`docs/LLD.md`](./docs/LLD.md)
- **OWASP Security Controls:** [`docs/OWASP-DEVSECOPS-SECURITY.md`](./docs/OWASP-DEVSECOPS-SECURITY.md)

## Step-by-Step Execution Guide

1. **Run Local Ollama (Optional for live LLM inference)**
   ```bash
   ollama pull llama3.2:1b
   ollama serve
   ```
   *(Runs cleanly without Ollama installed using deterministic offline RCA fallback.)*

2. **Start the AIOps REST API & Test with Postman**
   ```bash
   python -m src.aiops_api
   ```
   Import `postman/aiops-ollama-platform.postman_collection.json` and `postman/local.postman_environment.json` into Postman to test `GET /health`, `POST http://localhost:11434/api/generate`, and `POST /api/v1/triage`.

3. **Run Tests & Governance Validation**
   ```powershell
   pytest -v tests/
   ./scripts/Test-AIOpsPlatform.ps1 -DryRun
   ```

4. **Validate Terraform & Bicep IaC**
   ```bash
   terraform -chdir=terraform fmt -check -recursive
   terraform -chdir=terraform init -backend=false
   terraform -chdir=terraform validate
   az bicep build --file bicep/main.bicep --stdout > /dev/null
   ```
