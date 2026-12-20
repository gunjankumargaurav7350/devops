param environmentName string = 'dev'
param location string = resourceGroup().location
param tags object = {
  Workload: 'Azure-AIOps-Ollama'
  Owner: 'Gunjan Kumar Gaurav'
  ManagedBy: 'Bicep'
}

module monitoring './modules/log_analytics.bicep' = {
  name: 'law-${environmentName}'
  params: {
    workspaceName: 'law-aiops-${environmentName}'
    location: location
    tags: tags
  }
}

module storage './modules/storage.bicep' = {
  name: 'st-${environmentName}'
  params: {
    storageAccountName: 'staiops${environmentName}001'
    location: location
    tags: tags
  }
}

output logAnalyticsId string = monitoring.outputs.workspaceId
output storageId string = storage.outputs.storageId
