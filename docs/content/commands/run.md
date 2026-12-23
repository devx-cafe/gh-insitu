---
title: gh insitu run
description: Execute selected waves of checks.
---

## NAME

**gh insitu run** - execute one or more waves.

## SYNOPSIS

```text
gh insitu run [OPTIONS] WAVE-ID [WAVE-ID...]
```

## DESCRIPTION

Runs selected waves in the supplied order. Checks in a wave with
`parallel: true` run concurrently. A failed wave stops subsequent waves when
`defaults.die-on-error` is true.

In GitHub Actions, completed checks are reported as commit statuses when the
repository, SHA, and token are available. Status reporting errors do not stop
the run.

## OPTIONS

- **-c, --config FILE**: Configuration path. Default: `.insitu.yml`.
- **-p, --plan**: Validate and show the execution plan without running checks.
- **--verbose**: Print output for all checks; enabled by default in GitHub Actions.
- **--append-only**: Disable live terminal redraws. GitHub Actions and
  non-interactive output use append-only output by default.
- **--mark-pending**: Mark selected checks pending without running them.
  Requires GitHub Actions, `GITHUB_REPOSITORY`, `GITHUB_SHA`, and a token.
- **-h, --help**: Show help.

## EXAMPLES

```sh
gh insitu run --plan static test
gh insitu run static test
gh insitu run --verbose --append-only static
```
