module "resource_groups" {
  source   = "./modules/resource_group"
  for_each = var.environments

  name     = each.value.rg_name
  location = each.value.location
  tags     = each.value.tags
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
  tags                = each.value.tags

  depends_on = [module.resource_groups]
}

module "ollama_hosts" {
  source   = "./modules/linux_vm"
  for_each = var.environments

  vm_name             = each.value.vm_name
  resource_group_name = module.resource_groups[each.key].name
  location            = module.resource_groups[each.key].location
  subnet_id           = module.networks[each.key].subnet_id
  vm_size             = each.value.vm_size
  tags                = each.value.tags

  depends_on = [module.networks]
}

module "log_analytics" {
  source   = "./modules/log_analytics"
  for_each = var.environments

  name                = each.value.law_name
  resource_group_name = module.resource_groups[each.key].name
  location            = module.resource_groups[each.key].location
  tags                = each.value.tags

  depends_on = [module.resource_groups]
}

module "audit_storage" {
  source   = "./modules/storage_account"
  for_each = var.environments

  name                = each.value.storage_name
  resource_group_name = module.resource_groups[each.key].name
  location            = module.resource_groups[each.key].location
  tags                = each.value.tags

  depends_on = [module.resource_groups]
}
