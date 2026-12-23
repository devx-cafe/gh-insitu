---
title: gh insitu init
description: Create a starter configuration and pre-commit hook.
---

## NAME

**gh insitu init** - initialize InSitu in a repository.

## SYNOPSIS

```text
gh insitu init [--config FILE] [--force]
```

## DESCRIPTION

Creates a starter configuration and writes `.git/hooks/pre-commit`. The hook
runs the starter `static` and `test` waves. An existing hook is overwritten.
An existing configuration is kept unless `--force` is specified. The hook
always uses `.insitu.yml`, even when `--config` specifies another path.

## OPTIONS

- **-c, --config FILE**: Configuration path. Default: `.insitu.yml`.
- **-f, --force**: Overwrite an existing configuration.
- **-h, --help**: Show help.

## EXAMPLES

```sh
gh insitu init
gh insitu init --config checks.yml --force
```
