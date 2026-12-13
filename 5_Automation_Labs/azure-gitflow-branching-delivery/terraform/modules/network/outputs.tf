output "vnet_id" {
  description = "Virtual network ID."
  value       = azurerm_virtual_network.this.id
}

output "subnet_id" {
  description = "Workload subnet ID."
  value       = azurerm_subnet.workload.id
}

output "nsg_id" {
  description = "Network security group ID."
  value       = azurerm_network_security_group.this.id
}
