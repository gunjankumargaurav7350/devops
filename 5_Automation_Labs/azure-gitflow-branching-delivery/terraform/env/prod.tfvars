environments = {
  "prod" = {
    location       = "centralindia"
    rg_name        = "rg-gitflow-prod-ci"
    vnet_name      = "vnet-gitflow-prod"
    address_space  = ["10.42.0.0/16"]
    subnet_name    = "snet-app-prod"
    subnet_prefix  = ["10.42.1.0/24"]
    allowed_cidr   = "10.0.0.0/8"
    vm_name        = "vm-gitflow-prod-01"
    vm_size        = "Standard_D2s_v4"
    os_disk_type   = "Premium_LRS"
    git_branch     = "main"
    pipeline_name  = "prod-pipeline"
    consumer_group = "End Users"
    tags           = { Environment = "prod", Strategy = "GitFlow" }
  }
}
