# Git Conventions (Detailed Reference)

## Commits

Use **Conventional Commits** in English:

```
feat(scope): add user authentication
fix(api): handle null response from provider
refactor(core): extract template logic
docs(readme): update installation steps
test(api): add service layer unit tests
chore(deps): upgrade dependencies
```

### Types
| Type | When |
|------|------|
| `feat` | New functionality |
| `fix` | Bug fix |
| `refactor` | Code restructuring (no behavior change) |
| `docs` | Documentation only |
| `test` | Adding or fixing tests |
| `chore` | Dependencies, CI, tooling |

### Scopes

Adapt scopes to your project modules (e.g., `api`, `web`, `core`, `docs`, `tests`, `deps`, `ci`).

Define your project-specific scopes in `docs/bmad/project_context.md`.

### Rules
- Description starts lowercase, no period at end
- Keep subject under 72 characters
- Add body for complex changes (blank line after subject)
- Always in English

## Branches

```
feat/<description>
fix/<description>
refactor/<description>
docs/<description>
```

Examples:
```
feat/user-authentication
fix/null-dashboard-state
refactor/prompt-templates
docs/payment-requirements
```
