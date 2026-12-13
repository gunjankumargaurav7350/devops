# Automated Git Repository Provisioning

Self-service Git repository provisioner built for platform teams: enforces naming rules, provisions repositories via the GitHub REST API, and scaffolds standard governance templates (`CODEOWNERS`, visibility policy, and default branch targets).

## Repository Layout

```text
.
├── .github/workflows/repo-provisioning.yml
├── azure-pipelines.yml
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   └── architecture-pipeline-flow.svg
├── scripts/
│   └── New-StandardGitRepo.ps1
└── templates/
    └── CODEOWNERS.template
```

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

## Prerequisites

- **PowerShell** `7+` (or Windows PowerShell `5.1`)
- **GitHub Personal Access Token (PAT)** with `repo` and `admin:org` (for org repos) scopes stored in `GH_TOKEN` or `GITHUB_TOKEN` for live provisioning

## Step-by-Step Execution Guide

1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/git-automated-repo-provisioning.git
   cd git-automated-repo-provisioning
   ```

2. **Review governance templates**
   Inspect [templates/CODEOWNERS.template](./templates/CODEOWNERS.template) and adjust default reviewer handles if needed.

3. **Simulate repository creation in Dry-Run mode**
   Note: `-RepoName` must match `^[a-z0-9-]{3,50}$`.
   ```powershell
   ./scripts/New-StandardGitRepo.ps1 `
     -RepoName "payments-api-service" `
     -Owner "gunjankumargaurav7350" `
     -Visibility "private" `
     -CodeOwners "@gunjankumargaurav7350/platform-reviewers" `
     -DryRun
   ```

4. **Set GitHub credentials for Live provisioning**
   ```powershell
   $env:GITHUB_TOKEN = "<your-github-pat>"
   ```

5. **Provision the repository Live**
   ```powershell
   ./scripts/New-StandardGitRepo.ps1 `
     -RepoName "payments-api-service" `
     -Owner "gunjankumargaurav7350" `
     -Visibility "private" `
     -CodeOwners "@gunjankumargaurav7350/platform-reviewers"
   ```

6. **Trigger via Self-Service CI/CD**
   - In GitHub, open **Actions -> [repo-provisioning.yml](./.github/workflows/repo-provisioning.yml) -> Run workflow**, or run [azure-pipelines.yml](./azure-pipelines.yml).

## Design Docs
- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)
