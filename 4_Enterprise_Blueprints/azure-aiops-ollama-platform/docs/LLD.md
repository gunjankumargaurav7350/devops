# Low-Level Design — Azure AIOps & Local Ollama LLM Platform

## Component Specifications
| Component | Path | Responsibility |
| :--- | :--- | :--- |
| Local Ollama Client & Policy | `src/ollama_client.py` | Calls `POST /api/generate`, falls back cleanly offline, enforces human approval on HIGH/MEDIUM risk |
| REST Triage Server | `src/aiops_api.py` | Exposes `GET /health` and `POST /api/v1/triage` |
| Postman Suite | `postman/aiops-ollama-platform.postman_collection.json` | Executable API tests for Ollama and AIOps triage server |
| Azure Function & Logic App | `functions/`, `logic_apps/` | Common Alert Schema receiver and escalation approval workflow |
| Runbook & Policies | `runbooks/`, `policies/` | Guardrailed PowerShell remediation + custom Azure Policy rules |
| Terraform & Bicep | `terraform/`, `bicep/` | Parent-child `for_each` Terraform + Bicep modules |

## Sequence Diagram
```mermaid
sequenceDiagram
    autonumber
    participant PM as Postman / Azure Function
    participant API as AIOps Triage API
    participant OLL as Ollama (llama3.2:1b)
    participant LA as Human Approval Gate
    PM->>API: POST /api/v1/triage
    API->>OLL: POST /api/generate
    OLL-->>API: Root Cause + Runbook Recommendation
    API->>LA: Enforce requires_human_approval
    LA-->>PM: 200 OK (Approved / Pending Human Sign-off)
```
