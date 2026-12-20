# High-Level Design — Azure AIOps & Local Ollama LLM Platform

## Overview
Provides a private, data-sovereign AIOps incident triage and human-approved remediation platform powered by local **Ollama (`llama3.2:1b`)** inference, testable end-to-end via **Postman**, wired to **Azure Functions**, **Logic Apps**, **Azure Policies**, **PowerShell Runbooks**, and deployed with modular **Terraform (`for_each`)** and **Bicep**.

![AIOps Architecture](./architecture-pipeline-flow.svg)

## Architecture Flow
```mermaid
flowchart LR
    AL["Azure Monitor / CI Alert"] --> FN["functions/function_app.py"]
    FN --> API["src/aiops_api.py"]
    API --> OL["Local Ollama (localhost:11434)"]
    API --> LA["logic_apps/incident-escalation-workflow.json"]
    LA -->|"Human Approved"| RB["runbooks/Invoke-AIOpsRemediation.ps1"]
```
