# Low-Level Design — PAT Token Expiry Monitor

- `scripts/check-pat-expiry.js`: Computes `daysLeft`, classifies `EXPIRED` / `EXPIRING_SOON` / `VALID`, and flags `overScoped`.
- `scripts/Monitor-PatExpiry.ps1`: Prints formatted audit table and counts tokens requiring action.

```mermaid
sequenceDiagram
    autonumber
    participant CRON as Daily 08:00 UTC
    participant PS as Monitor-PatExpiry.ps1
    participant JS as check-pat-expiry.js
    CRON->>PS: Start token sweep
    PS->>JS: Evaluate validTo and scope
    JS-->>PS: Token audit JSON
```
