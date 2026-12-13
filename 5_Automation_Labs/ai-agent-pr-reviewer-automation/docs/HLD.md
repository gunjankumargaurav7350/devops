# High-Level Design — PR Checker with Agent

![Architecture & Pipeline Flow](./architecture-pipeline-flow.svg)

```mermaid
flowchart LR
    PR["Pull Request Diff"] --> PARSE["pr-agent-reviewer.js"]
    PARSE --> RULES["Deterministic Risk Rules (SEC-01..03, OPS-01)"]
    RULES --> LLM["Optional LLM Summary Context"]
    LLM --> CMT["Post Advisory PR Review (Human Approval Required)"]
```
