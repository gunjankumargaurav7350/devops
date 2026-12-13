output "pim_eligible_role_assignments" {
  description = "Map of PIM eligible role assignments"
  value       = { for k, v in azurerm_pim_eligible_role_assignment.this : k => v.id }
}
