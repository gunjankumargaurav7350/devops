terraform {
  required_version = ">= 1.5.0"
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 3.90.0"
    }
  }
}

provider "azurerm" {
  features {}
}

# Modular Azure Policy Initiatives evaluated via for_each + map
module "policy_initiatives" {
  source   = "./modules/azure-policy-initiatives"
  for_each = var.governance_baselines

  subscription_ids = each.value.subscription_ids
}

# Modular Entra ID Privileged Identity Management (PIM) evaluated via for_each + map
module "entra_pim" {
  source   = "./modules/entra-pim"
  for_each = var.pim_role_batches

  eligible_roles = each.value.eligible_roles
}
