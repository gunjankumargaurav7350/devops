# Low-Level Design — Unified DevOps Monorepo & Daily Automation

## Repository Folder Inventory
| Folder | Count / Scope | Validation / Automation |
| :--- | :--- | :--- |
| `0_Linux` .. `AIOps` | Study & reference stacks | `terraform-ci-cd.yml` (`1_Terraform` `fmt` + `init` + `validate`) |
| `4_Enterprise_Blueprints` | 18 consolidated Azure & DevSecOps repos | Preserved per-project HLD/LLD, Terraform modules, and workflows |
| `5_Automation_Labs` | 34 automation & monolith repos | Per-project Parent-Child `for_each` Terraform + Node/PowerShell tests |
| `6_Engineering_Journal` | Monthly notes + `scripts/daily-pulse.js` | `verify-notes.js` + `.github/workflows/daily-traffic.yml` |

## Daily Automated Traffic Workflow (`.github/workflows/daily-traffic.yml`)
- **Schedule:** `30 3 * * *` (09:00 IST), `15 9 * * *` (14:45 IST), `45 14 * * *` (20:15 IST), plus `workflow_dispatch`.
- **Operation:** Runs `node 6_Engineering_Journal/scripts/daily-pulse.js` and `node 6_Engineering_Journal/scripts/verify-notes.js`, commits under `Gunjan Kumar Gaurav <gunjankumargaurav7@gmail.com>`, and pushes to `main`.
