output "aiops_environments" {
  value = {
    for k, vm in module.ollama_hosts : k => {
      resource_group = module.resource_groups[k].name
      vnet_id        = module.networks[k].vnet_id
      vm_id          = vm.vm_id
      private_ip     = vm.private_ip_address
      law_id         = module.log_analytics[k].id
      storage_id     = module.audit_storage[k].id
    }
  }
}
