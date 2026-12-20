environments = {
  "prod" = {
    location      = "centralindia"
    rg_name       = "rg-aiops-ollama-prod"
    vnet_name     = "vnet-aiops-prod"
    address_space = ["10.71.0.0/16"]
    subnet_name   = "snet-aiops-prod"
    subnet_prefix = ["10.71.1.0/24"]
    vm_name       = "vm-aiops-ollama-prod"
    law_name      = "law-aiops-prod"
    storage_name  = "staiopsprod001"
    tags          = { Environment = "prod", Workload = "Azure-AIOps-Ollama", Owner = "Gunjan Kumar Gaurav" }
  }
}
