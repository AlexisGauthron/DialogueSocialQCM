# Testing Guide

## Running Tests

<!-- REPLACE: Add your project-specific test commands below -->

```bash
# Example (replace with your actual commands):
# npm test
# pytest tests/
# go test ./...
# cargo test
```

## Linting

<!-- REPLACE: Add your project-specific lint commands below -->

```bash
# Example (replace with your actual commands):
# npm run lint
# ruff check .
# golangci-lint run
# cargo clippy
```

## Test Structure

<!-- REPLACE: Describe your project's test file organization -->

Organize tests to mirror your source code structure. Place integration tests in a dedicated subdirectory.

## Naming Conventions

<!-- REPLACE: Add your project-specific test naming conventions -->

- Be descriptive: test names should explain scenario and expected outcome
- Example: `test_login_with_expired_token_returns_401`

## Architecture Validation

<!-- REPLACE: If you have an architecture validation script, document it here -->

If your project uses an architecture validation tool, document the command and expected behavior:

```bash
# Example:
# python scripts/check_architecture.py
# Exit code 0 = PASS, 1 = FAIL
```

## Patterns

- **Arrange-Act-Assert**: Set up data, execute action, verify result
- **Mock external services**: Never call real APIs in unit tests
- **Integration tests**: Place in a dedicated `integration/` subdirectory
- **Fixtures**: Use your framework's fixture/setup mechanism (e.g., pytest fixtures, beforeEach, setup functions)
