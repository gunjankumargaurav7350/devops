# High-Level Design — PAT Token Expiry Monitor

![Architecture & Pipeline Flow](./architecture-pipeline-flow.svg)

```mermaid
flowchart LR
    API["PAT Lifecycle Metadata"] --> EVAL["check-pat-expiry.js"]
    EVAL -->|"daysLeft <= 14"| ROT["Notify Owner to Rotate"]
    EVAL -->|"full_access"| SCP["Flag Least-Privilege Violation"]
```
