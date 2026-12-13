environments = {
  "qa" = {
    location       = "centralindia"
    rg_name        = "rg-gitflow-qa-ci"
    vnet_name      = "vnet-gitflow-qa"
    address_space  = ["10.41.0.0/16"]
    subnet_name    = "snet-app-qa"
    subnet_prefix  = ["10.41.1.0/24"]
    allowed_cidr   = "10.0.0.0/8"
    vm_name        = "vm-gitflow-qa-01"
    vm_size        = "Standard_D2s_v4"
    os_disk_type   = "StandardSSD_LRS"
    git_branch     = "release/1.2"
    pipeline_name  = "qa-pipeline"
    consumer_group = "Testing Team"
    tags           = { Environment = "qa", Strategy = "GitFlow" }
  }
}
