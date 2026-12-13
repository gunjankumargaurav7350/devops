variable "governance_baselines" {
  type = map(object({
    subscription_ids = list(string)
  }))
  description = "Target Zero Trust Azure Policy baseline batches mapped via for_each."
  default = {
    "core-subscriptions" = {
      subscription_ids = ["00000000-0000-0000-0000-000000000000"]
    }
  }
}

variable "pim_role_batches" {
  type = map(object({
    eligible_roles = map(object({
      scope              = string
      role_definition_id = string
      principal_id       = string
      duration_hours     = optional(number, 8)
      start_date_time    = optional(string)
    }))
  }))
  description = "Map of Entra ID PIM eligible role batches evaluated via for_each."
  default = {
    "secops-baseline" = {
      eligible_roles = {
        "secops-contributor" = {
          scope              = "/subscriptions/00000000-0000-0000-0000-000000000000"
          role_definition_id = "/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.Authorization/roleDefinitions/b24988ac-6180-42a0-ab82-48a7797a66f5"
          principal_id       = "00000000-0000-0000-0000-000000000000"
          duration_hours     = 8
        }
      }
    }
  }
}
