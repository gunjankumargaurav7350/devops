# Low-Level Design — CI/CD Pipeline Metrics Dashboard

- `scripts/build-dashboard.js`: Computes `total`, `succeeded`, `failed`, `successRatePct`, and `avgDurationMinutes`, then writes `dist/index.html`.
- `tests/test-dashboard.js`: Asserts KPI math and generated HTML output against `tests/sample-runs.json`.

```mermaid
sequenceDiagram
    autonumber
    participant CI as dashboard.yml
    participant JS as build-dashboard.js
    participant OUT as dist/index.html
    CI->>JS: Pass runs JSON
    JS->>JS: Compute metrics & render HTML table
    JS->>OUT: Write static dashboard file
```
