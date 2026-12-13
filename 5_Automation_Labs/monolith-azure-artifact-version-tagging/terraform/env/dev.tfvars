environments = {
  "dev" = {
    location       = "centralindia"
    rg_name        = "rg-azureartifa-dev"
    vnet_name      = "vnet-azureartifa-dev"
    address_space  = ["10.51.0.0/16"]
    subnet_name    = "snet-app-dev"
    subnet_prefix  = ["10.51.1.0/24"]
    allowed_cidr   = "10.0.0.0/8"
    vm_name        = "vm-azureartifa-dev"
    vm_size        = "Standard_D2s_v4"
    pipeline_stage = "Stage 3"
    tags = {
      Environment = "dev"
      Workload    = "Monolith"
      Stage       = "Stage 3"
      ManagedBy   = "Terraform"
    }
  }
}
