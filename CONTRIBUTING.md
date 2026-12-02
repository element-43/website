# Contributing guide

## 1. Before you push

```shell
pnpm check
```

This runs the formatting check, the linter, the type checker and the tests — the same four checks CI runs on a pull request. Read [AGENTS.md](AGENTS.md) for the project structure and code conventions; it applies to people as much as to AI agents.

## 2. Commit messages

Commit messages follow [conventional commits](https://www.conventionalcommits.org) and are validated by commitlint. Each message has a **type**, an optional **scope** and a **subject**:

```
type(scope?): subject  #scope is optional
```

Limit the whole message to 72 characters or less. Example:

```
feat(chat): add message composer
```

### 2.1. Type

Must be one of the following:

- **build**: Changes that affect the build system or external dependencies (example scopes: pnpm)
- **chore**: Changes that don't really fall under any other type
- **ci**: Changes to the CI configuration files and scripts
- **docs**: Documentation only changes
- **feat**: A new feature
- **fix**: A bug fix
- **perf**: A code change that improves performance
- **refactor**: A code change that neither fixes a bug nor adds a feature
- **revert**: Revert a previous commit
- **test**: Adding missing tests or correcting existing tests

### 2.2. Scope

A scope may be provided to a commit's type, to provide additional contextual information, and is contained within parentheses.

### 2.3. Subject

The subject contains a succinct description of the change:

- use the present tense ("add feature", not "added feature")
- use the imperative mood ("move cursor to...", not "moves cursor to...")
- don't capitalise the first letter
- don't use a full stop (.) at the end

## 3. Pull requests

1. Create a branch from `main` using the convention `<feat|fix|build>/name-of-issue`.
2. Once the code is ready to be merged into `main`, open a pull request.
   > ⚠️ **NOTE:** The title must conform to the conventional commit format above. It is validated in CI.
3. Merge with "Squash and merge" so the history on `main` keeps a 1:1 ratio with pull requests.
