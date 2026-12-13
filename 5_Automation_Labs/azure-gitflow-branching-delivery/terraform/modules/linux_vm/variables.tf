variable "vm_name" {
  type        = string
  description = "Virtual machine name."
}

variable "resource_group_name" {
  type        = string
  description = "Target resource group name."
}

variable "location" {
  type        = string
  description = "Azure region."
}

variable "subnet_id" {
  type        = string
  description = "Subnet ID for the VM NIC."
}

variable "vm_size" {
  type        = string
  description = "Azure VM SKU size."
  default     = "Standard_D2s_v4"
}

variable "admin_username" {
  type        = string
  description = "Linux administrator username."
  default     = "azureops"
}

variable "os_disk_type" {
  type        = string
  description = "OS managed disk storage type."
  default     = "StandardSSD_LRS"
}

variable "create_public_ip" {
  type        = bool
  description = "Whether to attach a standard static public IP for direct endpoint testing."
  default     = true
}

variable "image" {
  type = object({
    publisher = string
    offer     = string
    sku       = string
    version   = string
  })
  description = "Marketplace VM image coordinates."
  default = {
    publisher = "Canonical"
    offer     = "0001-com-ubuntu-server-jammy"
    sku       = "22_04-lts-gen2"
    version   = "latest"
  }
}

variable "tags" {
  type        = map(string)
  description = "Resource tags."
  default     = {}
}
