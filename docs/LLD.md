# Low-Level Design — Unified DevOps Monorepo & Daily Automation

## Repository Folder Inventory
| Folder | Count / Scope | Validation / Automation |
| :--- | :--- | :--- |
| `0_Linux` .. `AIOps` | Study & reference stacks | `terraform-ci-cd.yml` (`1_Terraform` `fmt` + `init` + `validate`) |
| `4_Enterprise_Blueprints` | 18 consolidated Azure & DevSecOps repos | Preserved per-project HLD/LLD, Terraform modules, and workflows |
| `5_Automation_Labs` | 34 automation & monolith repos | Per-project Parent-Child `for_each` Terraform + Node/PowerShell tests |
| `scripts/update-health-report.js` | Live `.tf`/`.yml`/`.ps1`/`.js`/`.svg` inventory | Outputs `docs/repo-health-status.md` via `.github/workflows/daily-traffic.yml` |

## Daily Automated Health Snapshot Workflow (`.github/workflows/daily-traffic.yml`)
- **Schedule:** `30 3 * * *` (09:00 IST), `15 9 * * *` (14:45 IST), `45 14 * * *` (20:15 IST), plus `workflow_dispatch`.
- **Operation:** Runs `node scripts/update-health-report.js`, commits under `Gunjan Kumar Gaurav <gunjankumargaurav7@gmail.com>`, and pushes cleanly to `main`.
