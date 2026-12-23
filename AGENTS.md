# gh-insitu agent instructions

## Project

`gh-insitu` is a Go GitHub CLI extension for running repository checks and tasks locally, in CI runners, and in agentic AI session environments. Define checks in the inventory in `.insitu.yml`, then run them in ordered waves. Keep local and CI behavior aligned.

- `main.go` is the entry point; `cmd/` contains Cobra commands.
- `internal/` contains configuration, execution, UI, and GitHub integration.
- `.insitu.yml` defines this repository's checks; `.githooks/` and
  `.github/workflows/` run them.
- Support Go 1.24 or newer and Linux, macOS, and Windows on AMD64 and ARM64.

## Changes and CLI

- Make minimal, focused changes, preserve existing behavior, and update
  directly affected tests and documentation.
- Use Cobra for CLI commands. Prefer named flags to new positional arguments,
  provide short forms for commonly used flags, and write concise help. Preserve
  existing documented command interfaces.
- Keep packages focused: CLI code in `cmd/`, internal functionality in
  `internal/`. Minimize dependencies and manage pinned versions in `go.mod`.
- Validate external inputs, never hard-code credentials, and use `crypto/rand`
  for random numbers. Profile performance-critical code when appropriate.

## Go conventions

- Format Go with `gofmt` and organize imports with `goimports`.
- Follow standard Go naming: short lowercase package names, camelCase
  variables, appropriately named interfaces, and capitalization that reflects
  export visibility.
- Check errors, wrap them with context using `%w`, and return them to the
  appropriate handler. Do not panic for normal errors.
- Add package comments and document exported identifiers. Include examples
  where they clarify complex behavior.
- Keep tests alongside the code in `*_test.go`; use table-driven tests for
  multiple cases. Follow the shared unit-testing skill below.

## Build and verification

- `make build` builds the current platform; `make build-all` builds all
  supported platform and architecture combinations.
- `make test` runs Go tests; `make coverage` runs them with coverage and checks
  the configured threshold. Use `make vet`, `make fmt`, and `make lint` for
  static checks and formatting.
- `.githooks/pre-commit` runs `./insitu run trunk-worthy test`; CI runs the
  same waves. These include spelling, Markdown and formatting checks, a build,
  and coverage. Build `insitu` first if needed. Run the relevant checks before
  committing, and report unavailable tools or checks rather than assuming
  they passed.

## Documentation

Keep `README.md` accurate and concise. Update it when a major or minor feature
changes the user-visible interface, configuration, commands, or installation;
patch-only changes without behavioral impact do not require an update. Put
extended documentation in `docs/` and link to it from the README.

## Shared skills

Follow the unit-testing rule when working on tests and the lint and pre-commit
rule when making changes. If your client does not expand the imports below,
read `.agents/skills/mom-unit-tests/SKILL.md` and
`.agents/skills/mom-lint-and-precommit/SKILL.md` directly.

@.agents/skills/mom-unit-tests/SKILL.md
@.agents/skills/mom-lint-and-precommit/SKILL.md
