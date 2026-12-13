# Low-Level Design — Automated Git Repo Provisioning

- `scripts/New-StandardGitRepo.ps1`: Enforces lowercase hyphenated naming regex, builds provisioning payload, and creates repo via `POST /user/repos`.
- `templates/CODEOWNERS.template`: Default code-owner rules protecting `/terraform/` and `/.github/`.

```mermaid
sequenceDiagram
    autonumber
    participant OP as Engineer
    participant PS as New-StandardGitRepo.ps1
    participant GH as GitHub REST API
    OP->>PS: RepoName, Visibility, DryRun
    PS->>PS: Validate naming regex
    opt Live Execution
        PS->>GH: POST /user/repos (auto_init=true)
        PS->>GH: Apply branch protection & CODEOWNERS
    end
```
