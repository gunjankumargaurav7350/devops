variable "vm_name" {
  type = string
}

variable "resource_group_name" {
  type = string
}

variable "location" {
  type = string
}

variable "subnet_id" {
  type = string
}

variable "vm_size" {
  type    = string
  default = "Standard_D2s_v4"
}

variable "admin_username" {
  type    = string
  default = "azureuser"
}

variable "os_disk_type" {
  type    = string
  default = "StandardSSD_LRS"
}

variable "create_public_ip" {
  type    = bool
  default = false
}

variable "tags" {
  type    = map(string)
  default = {}
}
