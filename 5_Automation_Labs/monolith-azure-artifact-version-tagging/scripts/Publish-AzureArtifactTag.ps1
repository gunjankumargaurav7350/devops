param(
  [string]$Version = "1.4.2",
  [string]$CommitSha = "c0ffee1234",
  [string]$BuildId = "412",
  [switch]$DryRun
)
$ErrorActionPreference = "Stop"
$manifest = node "$PSScriptRoot/package-and-tag-artifact.js" $Version $CommitSha $BuildId
$mode = if ($DryRun) { "DryRun - Skip Azure Artifacts Upload" } else { "Push to Feed" }
Write-Output "Artifact Manifest Ready [$mode]:"
Write-Output $manifest
