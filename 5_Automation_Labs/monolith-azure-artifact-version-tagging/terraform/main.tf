module "resource_groups" {
  source   = "./modules/resource_group"
  for_each = var.environments

  name     = each.value.rg_name
  location = each.value.location
  tags = merge(each.value.tags, {
    PipelineStage = each.value.pipeline_stage
  })
}

module "networks" {
  source   = "./modules/network"
  for_each = var.environments

  vnet_name           = each.value.vnet_name
  resource_group_name = module.resource_groups[each.key].name
  location            = module.resource_groups[each.key].location
  address_space       = each.value.address_space
  subnet_name         = each.value.subnet_name
  subnet_prefix       = each.value.subnet_prefix
  allowed_cidr        = each.value.allowed_cidr
  tags                = each.value.tags

  depends_on = [module.resource_groups]
}

module "linux_vms" {
  source   = "./modules/linux_vm"
  for_each = var.environments

  vm_name             = each.value.vm_name
  resource_group_name = module.resource_groups[each.key].name
  location            = module.resource_groups[each.key].location
  subnet_id           = module.networks[each.key].subnet_id
  vm_size             = each.value.vm_size
  os_disk_type        = each.value.os_disk_type
  create_public_ip    = each.value.create_public_ip
  tags = merge(each.value.tags, {
    PipelineStage = each.value.pipeline_stage
  })

  depends_on = [module.networks]
}

module "artifact_storage" {
  source   = "./modules/storage_account"
  for_each = var.environments

  name                = substr("stazureartifa${each.key}01", 0, 24)
  resource_group_name = module.resource_groups[each.key].name
  location            = module.resource_groups[each.key].location
  tags                = each.value.tags

  depends_on = [module.resource_groups]
}
