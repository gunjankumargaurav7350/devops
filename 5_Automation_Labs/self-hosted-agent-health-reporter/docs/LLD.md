# Low-Level Design — Agent Health Reporter

- `scripts/Get-AgentHealthReport.ps1`: Inspects filesystem `PSDrive` metrics, computes `UsedPct` and `FreeGB`, and classifies `HEALTHY` / `WARNING` / `CRITICAL`.
- `scripts/agent-disk-check.sh`: Portable POSIX `df -P -h` check for Ubuntu/RHEL self-hosted runners.

```mermaid
sequenceDiagram
    autonumber
    participant CRON as 6h Cron Sweep
    participant PS as Get-AgentHealthReport.ps1
    participant OS as Agent Filesystem
    CRON->>PS: Execute health audit
    PS->>OS: Query FileSystem drives
    OS-->>PS: Used & Free bytes
    PS-->>CRON: Table + Status (Exit 0 or 2)
```
