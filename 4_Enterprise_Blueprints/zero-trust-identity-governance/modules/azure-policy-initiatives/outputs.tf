output "policy_set_definition_id" {
  description = "ID of the Zero Trust Policy Set Definition"
  value       = azurerm_policy_set_definition.zero_trust_baseline.id
}

output "policy_assignments" {
  description = "Map of subscription policy assignments"
  value       = { for k, v in azurerm_subscription_policy_assignment.this : k => v.id }
}
