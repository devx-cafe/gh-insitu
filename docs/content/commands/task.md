---
title: gh insitu task
description: Execute one inventory entry directly.
---

## NAME

**gh insitu task** - execute a single inventory entry.

## SYNOPSIS

```text
gh insitu task [OPTIONS] INVENTORY-ID
```

## DESCRIPTION

Runs an inventory entry, even if it is not referenced by a wave. Timeout and
die-on-error options override the resolved configuration for this invocation.
In GitHub Actions, completed tasks are reported as commit statuses when the
repository, SHA, and token are available.

## OPTIONS

- **-c, --config FILE**: Configuration path. Default: `.insitu.yml`.
- **-p, --plan**: Validate and show the resolved task without executing it.
- **--timeout DURATION**: Override the timeout, for example `30s` or `5m`.
- **--die-on-error[=BOOL]**: Override the effective die-on-error setting.
- **--verbose**: Print output even when the task passes; enabled by default in
  GitHub Actions.
- **-h, --help**: Show help.

## EXAMPLES

```sh
gh insitu task --plan build
gh insitu task build --timeout 30s
gh insitu task build --die-on-error=false
```
