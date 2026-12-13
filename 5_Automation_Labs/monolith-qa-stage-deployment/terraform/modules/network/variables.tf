variable "vnet_name" {
  type = string
}

variable "resource_group_name" {
  type = string
}

variable "location" {
  type = string
}

variable "address_space" {
  type = list(string)
}

variable "subnet_name" {
  type = string
}

variable "subnet_prefix" {
  type = list(string)
}

variable "allowed_cidr" {
  type    = string
  default = "10.0.0.0/8"
}

variable "tags" {
  type    = map(string)
  default = {}
}
