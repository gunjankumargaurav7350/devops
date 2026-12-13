variable "environments" {
  type = map(object({
    location         = string
    rg_name          = string
    vnet_name        = string
    address_space    = list(string)
    subnet_name      = string
    subnet_prefix    = list(string)
    allowed_cidr     = string
    vm_name          = string
    vm_size          = optional(string, "Standard_D2s_v4")
    os_disk_type     = optional(string, "StandardSSD_LRS")
    create_public_ip = optional(bool, false)
    pipeline_stage   = string
    tags             = optional(map(string), {})
  }))
  description = "Environment map provisioned using Terraform for_each for monolith-enterprise-end-to-end-cicd."
  default = {
    "dev" = {
      location       = "centralindia"
      rg_name        = "rg-enterprisee-dev"
      vnet_name      = "vnet-enterprisee-dev"
      address_space  = ["10.50.0.0/16"]
      subnet_name    = "snet-app-dev"
      subnet_prefix  = ["10.50.1.0/24"]
      allowed_cidr   = "10.0.0.0/8"
      vm_name        = "vm-enterprisee-dev"
      vm_size        = "Standard_D2s_v4"
      pipeline_stage = "E2E Pipeline"
      tags           = { Environment = "dev", Workload = "Monolith", Stage = "E2E Pipeline", ManagedBy = "Terraform" }
    }
  }
}
