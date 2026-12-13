environments = {
  "prod" = {
    location       = "centralindia"
    rg_name        = "rg-manualappro-prod"
    vnet_name      = "vnet-manualappro-prod"
    address_space  = ["10.53.0.0/16"]
    subnet_name    = "snet-app-prod"
    subnet_prefix  = ["10.53.1.0/24"]
    allowed_cidr   = "10.0.0.0/8"
    vm_name        = "vm-manualappro-prod"
    vm_size        = "Standard_D2s_v4"
    pipeline_stage = "Stage 5"
    tags = {
      Environment = "prod"
      Workload    = "Monolith"
      Stage       = "Stage 5"
      ManagedBy   = "Terraform"
    }
  }
}
