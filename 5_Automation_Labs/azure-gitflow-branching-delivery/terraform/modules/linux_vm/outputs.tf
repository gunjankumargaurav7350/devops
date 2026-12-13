output "vm_id" {
  description = "Virtual machine ID."
  value       = azurerm_linux_virtual_machine.this.id
}

output "private_ip_address" {
  description = "Private IP address assigned to the VM."
  value       = azurerm_network_interface.this.private_ip_address
}

output "public_ip_address" {
  description = "Public IP address when enabled."
  value       = var.create_public_ip ? azurerm_public_ip.this[0].ip_address : null
}
