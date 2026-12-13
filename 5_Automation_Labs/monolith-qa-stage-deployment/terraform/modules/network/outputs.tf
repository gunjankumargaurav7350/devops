output "vnet_id" {
  value = azurerm_virtual_network.this.id
}

output "subnet_id" {
  value = azurerm_subnet.workload.id
}

output "nsg_id" {
  value = azurerm_network_security_group.this.id
}
