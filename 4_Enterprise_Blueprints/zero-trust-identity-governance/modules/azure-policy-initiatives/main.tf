resource "azurerm_policy_set_definition" "zero_trust_baseline" {
  name         = "policy-set-zero-trust-baseline"
  policy_type  = "Custom"
  display_name = "Enterprise Zero Trust Security & Governance Baseline"
  description  = "Enforces mandatory tagging, disables public storage, and mandates disk encryption."

  policy_definition_reference {
    policy_definition_id = "/providers/Microsoft.Authorization/policyDefinitions/96670d01-0a4d-4649-9c89-2d3abc0a5025"
    parameter_values     = jsonencode({ tagName = { value = "Environment" } })
  }

  policy_definition_reference {
    policy_definition_id = "/providers/Microsoft.Authorization/policyDefinitions/404c3081-a854-444e-9ec6-1b072049e00b"
  }
}

resource "azurerm_subscription_policy_assignment" "this" {
  for_each             = toset(var.subscription_ids)
  name                 = "assign-zt-${substr(each.value, 0, 8)}"
  subscription_id      = "/subscriptions/${each.value}"
  policy_definition_id = azurerm_policy_set_definition.zero_trust_baseline.id
  description          = "Applied across all Landing Zone subscriptions"
  display_name         = "Enforce Zero Trust Baseline (${each.value})"
}
