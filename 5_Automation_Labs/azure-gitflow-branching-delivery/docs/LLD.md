# Low-Level Design — Git Flow Multi-Environment Delivery

## Parent Variable Contract (`terraform/variables.tf`)
- `var.environments`: `map(object({ location, rg_name, vnet_name, address_space, subnet_name, subnet_prefix, allowed_cidr, vm_name, vm_size, os_disk_type, create_public_ip, git_branch, pipeline_name, consumer_group, tags }))`

## Child Module Inventory (`terraform/modules/`)
| Child Module | Resources Managed | Outputs |
| :--- | :--- | :--- |
| `modules/resource_group` | `azurerm_resource_group` | `id`, `name`, `location` |
| `modules/network` | `azurerm_virtual_network`, `azurerm_subnet`, `azurerm_network_security_group`, `azurerm_subnet_network_security_group_association` | `vnet_id`, `subnet_id`, `nsg_id` |
| `modules/linux_vm` | `tls_private_key`, `azurerm_public_ip`, `azurerm_network_interface`, `azurerm_linux_virtual_machine` | `vm_id`, `private_ip_address`, `public_ip_address` |

## Environment-to-Pipeline Mapping
| Git Branch | Pipeline File | Variable File | Target VM & SKU | Consumers |
| :--- | :--- | :--- | :--- | :--- |
| `feature/*` PR | [`azure-pipelines.yml`](../azure-pipelines.yml) / [`pr-sonarqube-security.yml`](../.github/workflows/pr-sonarqube-security.yml) | — | Validation, SonarQube, Security Scan | Engineers |
| `develop` | [`.azure-devops/dev-pipeline.yml`](../.azure-devops/dev-pipeline.yml) / [`.github/workflows/dev-pipeline.yml`](../.github/workflows/dev-pipeline.yml) | [`terraform/env/dev.tfvars`](../terraform/env/dev.tfvars) | `vm-gitflow-dev-01` (`Standard_D2s_v4`) | Developers |
| `release/*` | [`.azure-devops/qa-pipeline.yml`](../.azure-devops/qa-pipeline.yml) / [`.github/workflows/qa-pipeline.yml`](../.github/workflows/qa-pipeline.yml) | [`terraform/env/qa.tfvars`](../terraform/env/qa.tfvars) | `vm-gitflow-qa-01` (`Standard_D2s_v4`) | Testing Team |
| `main` | [`.azure-devops/prod-pipeline.yml`](../.azure-devops/prod-pipeline.yml) / [`.github/workflows/prod-pipeline.yml`](../.github/workflows/prod-pipeline.yml) | [`terraform/env/prod.tfvars`](../terraform/env/prod.tfvars) | `vm-gitflow-prod-01` (`Standard_D2s_v4`) | End Users |

## Promotion Sequence

```mermaid
sequenceDiagram
    autonumber
    participant DEV as feature/checkout & feature/accounts
    participant PR as PR Gate (SonarQube + Security + TF Validate)
    participant D as develop (dev-pipeline)
    participant R as release/1.2 & hotfix/1 (qa-pipeline)
    participant M as main (prod-pipeline)
    DEV->>PR: Open PR into develop
    PR->>D: Merge after quality gates pass
    D->>D: Deploy Dev VM (env/dev.tfvars)
    D->>R: Cut release branch -> Deploy QA VM (Testing Team)
    R->>M: PR approval -> Deploy Prod VM (End Users)
```
