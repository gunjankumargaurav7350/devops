environments = {
  "qa" = {
    location       = "centralindia"
    rg_name        = "rg-prodchange-qa"
    vnet_name      = "vnet-prodchange-qa"
    address_space  = ["10.52.0.0/16"]
    subnet_name    = "snet-app-qa"
    subnet_prefix  = ["10.52.1.0/24"]
    allowed_cidr   = "10.0.0.0/8"
    vm_name        = "vm-prodchange-qa"
    vm_size        = "Standard_D2s_v4"
    pipeline_stage = "Stage 8"
    tags = {
      Environment = "qa"
      Workload    = "Monolith"
      Stage       = "Stage 8"
      ManagedBy   = "Terraform"
    }
  }
}
