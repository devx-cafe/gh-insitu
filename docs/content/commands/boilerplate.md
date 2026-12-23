---
title: gh insitu boilerplate
description: Apply files from a commit in another repository.
---

## NAME

**gh insitu boilerplate** - apply a remote commit as a template.

## SYNOPSIS

```text
gh insitu boilerplate --repo OWNER/REPO [OPTIONS]
```

## DESCRIPTION

Fetches files changed by a commit from a GitHub repository and applies them to
the working tree. New files are created; removed files are skipped. Existing
files are handled according to the selected strategy:

- **merge**: Preserve existing local content; template-only lines are not
  forced into existing files.
- **combine**: Combine local and template content using a union merge.
- **inject**: Deep-merge JSON, JSONC, YAML, and YML files; other files use
  `combine`. JSONC comments are stripped on write.

The working tree must be clean unless `--allow-dirty` is supplied. A token
must be available through `GH_TOKEN` or `GITHUB_TOKEN`.

## OPTIONS

- **--repo OWNER/REPO**: Source repository; required.
- **--ref REF**: Branch, tag, or commit SHA. Default: `HEAD`.
- **--strategy STRATEGY**: `merge`, `combine`, or `inject`. Default: `merge`.
- **--allow-dirty**: Allow staged or uncommitted changes.
- **-h, --help**: Show help.

## EXAMPLES

```sh
gh insitu boilerplate --repo org/templates --ref main
gh insitu boilerplate --repo org/templates --ref checks --strategy inject
```
