output "deployed_environments" {
  description = "Provisioned Azure monolith infrastructure summary per environment."
  value = {
    for k, vm in module.linux_vms : k => {
      resource_group = module.resource_groups[k].name
      vnet_id        = module.networks[k].vnet_id
      vm_id          = vm.vm_id
      private_ip     = vm.private_ip_address
      workspace_id   = module.log_analytics[k].workspace_id
    }
  }
}
