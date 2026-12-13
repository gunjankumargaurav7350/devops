# Low-Level Design — Push Monolith Artifact to Azure Artifacts with Immutable Tag

## Parent Input Contract (`terraform/variables.tf`)
- `var.environments`: `map(object({ location, rg_name, vnet_name, address_space, subnet_name, subnet_prefix, allowed_cidr, vm_name, vm_size, os_disk_type, create_public_ip, pipeline_stage, tags }))`

## Child Module Inventory (`terraform/modules/`)
| Module | Primary Azure / TLS Resources | Key Outputs |
| :--- | :--- | :--- |
| `modules/resource_group` | Managed via `for_each = var.environments` | See `modules/resource_group/outputs.tf` |
| `modules/network` | Managed via `for_each = var.environments` | See `modules/network/outputs.tf` |
| `modules/linux_vm` | Managed via `for_each = var.environments` | See `modules/linux_vm/outputs.tf` |
| `modules/storage_account` | Managed via `for_each = var.environments` | See `modules/storage_account/outputs.tf` |

## Environment Variable Files
- [`terraform/env/dev.tfvars`](../terraform/env/dev.tfvars)
- [`terraform/env/qa.tfvars`](../terraform/env/qa.tfvars)
- [`terraform/env/prod.tfvars`](../terraform/env/prod.tfvars)

## Execution Sequence

```mermaid
sequenceDiagram
    autonumber
    participant CI as Pipeline Runner
    participant SC as scripts/package-and-tag-artifact.js
    participant TF as Terraform (Parent + Child Modules)
    CI->>SC: Run Stage Gate & Validation Checks
    SC-->>CI: Exit 0 (Policy & Tests Green)
    CI->>TF: terraform init / validate / plan -var-file=env/dev.tfvars
    TF-->>CI: Infrastructure & State Verified
```
