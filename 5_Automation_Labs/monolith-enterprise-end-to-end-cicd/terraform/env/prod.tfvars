environments = {
  "prod" = {
    location       = "centralindia"
    rg_name        = "rg-enterprisee-prod"
    vnet_name      = "vnet-enterprisee-prod"
    address_space  = ["10.53.0.0/16"]
    subnet_name    = "snet-app-prod"
    subnet_prefix  = ["10.53.1.0/24"]
    allowed_cidr   = "10.0.0.0/8"
    vm_name        = "vm-enterprisee-prod"
    vm_size        = "Standard_D2s_v4"
    pipeline_stage = "E2E Pipeline"
    tags = {
      Environment = "prod"
      Workload    = "Monolith"
      Stage       = "E2E Pipeline"
      ManagedBy   = "Terraform"
    }
  }
}
