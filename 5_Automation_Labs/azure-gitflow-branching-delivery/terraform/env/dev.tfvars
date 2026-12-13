environments = {
  "dev" = {
    location       = "centralindia"
    rg_name        = "rg-gitflow-dev-ci"
    vnet_name      = "vnet-gitflow-dev"
    address_space  = ["10.40.0.0/16"]
    subnet_name    = "snet-app-dev"
    subnet_prefix  = ["10.40.1.0/24"]
    allowed_cidr   = "10.0.0.0/8"
    vm_name        = "vm-gitflow-dev-01"
    vm_size        = "Standard_D2s_v4"
    os_disk_type   = "StandardSSD_LRS"
    git_branch     = "develop"
    pipeline_name  = "dev-pipeline"
    consumer_group = "Developers"
    tags           = { Environment = "dev", Strategy = "GitFlow" }
  }
}
