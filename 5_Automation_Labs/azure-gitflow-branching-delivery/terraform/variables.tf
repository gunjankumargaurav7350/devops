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
    create_public_ip = optional(bool, true)
    git_branch       = string
    pipeline_name    = string
    consumer_group   = string
    tags             = optional(map(string), {})
  }))
  description = "Git Flow target environments (dev, qa, prod) deployed using for_each."
  default = {
    "dev" = {
      location       = "centralindia"
      rg_name        = "rg-gitflow-dev-ci"
      vnet_name      = "vnet-gitflow-dev"
      address_space  = ["10.40.0.0/16"]
      subnet_name    = "snet-app-dev"
      subnet_prefix  = ["10.40.1.0/24"]
      allowed_cidr   = "10.0.0.0/8"
      vm_name        = "vm-gitflow-dev-01"
      vm_size        = "Standard_D2s_v4"
      git_branch     = "develop"
      pipeline_name  = "dev-pipeline"
      consumer_group = "Developers"
      tags           = { Environment = "dev", ManagedBy = "Terraform", Strategy = "GitFlow" }
    }
  }
}
