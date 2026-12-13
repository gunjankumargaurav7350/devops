output "policy_set_definition_ids" {
  description = "Map of Zero Trust Policy Set Definition IDs"
  value       = { for k, m in module.policy_initiatives : k => m.policy_set_definition_id }
}

output "policy_assignments" {
  description = "Map of applied Zero Trust subscription policy assignments"
  value       = { for k, m in module.policy_initiatives : k => m.policy_assignments }
}

output "pim_eligible_role_assignments" {
  description = "Map of Entra ID PIM eligible role assignments managed via for_each"
  value       = { for k, m in module.entra_pim : k => m.pim_eligible_role_assignments }
}
