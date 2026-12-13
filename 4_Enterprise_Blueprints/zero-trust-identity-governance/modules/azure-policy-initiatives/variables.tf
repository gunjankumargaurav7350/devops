variable "subscription_ids" {
  description = "Target Azure subscription IDs to assign policies using for_each"
  type        = list(string)
  default     = []
}
