# Low-Level Design — PR Checker with Agent

- `scripts/pr-agent-reviewer.js`: Parses added `+` lines in unified diffs, matches `RISK_RULES`, flags `HIGH`/`CRITICAL` risks, and enforces `requiresHumanApproval: true`.
- `tests/test-pr-agent.js`: Verifies detection against `tests/sample.diff`.

```mermaid
sequenceDiagram
    autonumber
    participant PR as Pull Request
    participant CI as pr-agent.yml
    participant AG as pr-agent-reviewer.js
    PR->>CI: Open / Sync PR
    CI->>AG: Analyze unified diff
    AG-->>CI: JSON findings + blocked flag
    CI-->>PR: Surface findings for maintainer sign-off
```
