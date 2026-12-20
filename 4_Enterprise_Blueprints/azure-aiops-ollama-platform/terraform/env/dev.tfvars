environments = {
  "dev" = {
    location      = "centralindia"
    rg_name       = "rg-aiops-ollama-dev"
    vnet_name     = "vnet-aiops-dev"
    address_space = ["10.70.0.0/16"]
    subnet_name   = "snet-aiops-dev"
    subnet_prefix = ["10.70.1.0/24"]
    vm_name       = "vm-aiops-ollama-dev"
    law_name      = "law-aiops-dev"
    storage_name  = "staiopsdev001"
    tags          = { Environment = "dev", Workload = "Azure-AIOps-Ollama", Owner = "Gunjan Kumar Gaurav" }
  }
}
