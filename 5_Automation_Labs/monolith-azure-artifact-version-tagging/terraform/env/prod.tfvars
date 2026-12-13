environments = {
  "prod" = {
    location       = "centralindia"
    rg_name        = "rg-azureartifa-prod"
    vnet_name      = "vnet-azureartifa-prod"
    address_space  = ["10.53.0.0/16"]
    subnet_name    = "snet-app-prod"
    subnet_prefix  = ["10.53.1.0/24"]
    allowed_cidr   = "10.0.0.0/8"
    vm_name        = "vm-azureartifa-prod"
    vm_size        = "Standard_D2s_v4"
    pipeline_stage = "Stage 3"
    tags = {
      Environment = "prod"
      Workload    = "Monolith"
      Stage       = "Stage 3"
      ManagedBy   = "Terraform"
    }
  }
}
