environments = {
  "dev" = {
    location       = "centralindia"
    rg_name        = "rg-prodchange-dev"
    vnet_name      = "vnet-prodchange-dev"
    address_space  = ["10.51.0.0/16"]
    subnet_name    = "snet-app-dev"
    subnet_prefix  = ["10.51.1.0/24"]
    allowed_cidr   = "10.0.0.0/8"
    vm_name        = "vm-prodchange-dev"
    vm_size        = "Standard_D2s_v4"
    pipeline_stage = "Stage 8"
    tags = {
      Environment = "dev"
      Workload    = "Monolith"
      Stage       = "Stage 8"
      ManagedBy   = "Terraform"
    }
  }
}
