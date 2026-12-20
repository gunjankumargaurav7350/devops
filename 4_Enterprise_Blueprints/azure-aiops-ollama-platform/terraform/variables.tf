variable "environments" {
  type = map(object({
    location      = string
    rg_name       = string
    vnet_name     = string
    address_space = list(string)
    subnet_name   = string
    subnet_prefix = list(string)
    vm_name       = string
    vm_size       = optional(string, "Standard_D2s_v4")
    law_name      = string
    storage_name  = string
    tags          = optional(map(string), {})
  }))
  description = "AIOps + Ollama host environments provisioned with for_each."
  default = {
    "dev" = {
      location      = "centralindia"
      rg_name       = "rg-aiops-ollama-dev"
      vnet_name     = "vnet-aiops-dev"
      address_space = ["10.70.0.0/16"]
      subnet_name   = "snet-aiops-dev"
      subnet_prefix = ["10.70.1.0/24"]
      vm_name       = "vm-aiops-ollama-dev"
      vm_size       = "Standard_D2s_v4"
      law_name      = "law-aiops-dev"
      storage_name  = "staiopsdev001"
      tags          = { Environment = "dev", Workload = "Azure-AIOps-Ollama", Owner = "Gunjan Kumar Gaurav" }
    }
  }
}
