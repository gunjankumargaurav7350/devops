output "environment_endpoints" {
  description = "Provisioned VM and network summary per Git Flow environment."
  value = {
    for k, vm in module.linux_vms : k => {
      resource_group = module.resource_groups[k].name
      vnet_id        = module.networks[k].vnet_id
      vm_id          = vm.vm_id
      private_ip     = vm.private_ip_address
      public_ip      = vm.public_ip_address
    }
  }
}
