variable "vnet_name" {
  type        = string
  description = "Virtual network name."
}

variable "resource_group_name" {
  type        = string
  description = "Target resource group name."
}

variable "location" {
  type        = string
  description = "Azure region."
}

variable "address_space" {
  type        = list(string)
  description = "VNet CIDR block list."
}

variable "subnet_name" {
  type        = string
  description = "Workload subnet name."
}

variable "subnet_prefix" {
  type        = list(string)
  description = "Workload subnet CIDR block."
}

variable "allowed_cidr" {
  type        = string
  description = "Source CIDR allowed for HTTP/HTTPS and SSH access."
}

variable "tags" {
  type        = map(string)
  description = "Resource tags."
  default     = {}
}
