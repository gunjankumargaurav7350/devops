environments = {
  "qa" = {
    location       = "centralindia"
    rg_name        = "rg-enterprisee-qa"
    vnet_name      = "vnet-enterprisee-qa"
    address_space  = ["10.52.0.0/16"]
    subnet_name    = "snet-app-qa"
    subnet_prefix  = ["10.52.1.0/24"]
    allowed_cidr   = "10.0.0.0/8"
    vm_name        = "vm-enterprisee-qa"
    vm_size        = "Standard_D2s_v4"
    pipeline_stage = "E2E Pipeline"
    tags = {
      Environment = "qa"
      Workload    = "Monolith"
      Stage       = "E2E Pipeline"
      ManagedBy   = "Terraform"
    }
  }
}
