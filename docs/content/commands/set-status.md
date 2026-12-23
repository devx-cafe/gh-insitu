---
title: gh insitu set-status
description: Set a GitHub commit status.
---

## NAME

**gh insitu set-status** - set a status on a GitHub commit.

## SYNOPSIS

```text
gh insitu set-status [OPTIONS] STATE CONTEXT
```

## DESCRIPTION

Sets the status identified by `CONTEXT`. `STATE` must be `pending`, `success`,
`failure`, or `error`.

The repository and commit SHA default to `GITHUB_REPOSITORY` and
`GITHUB_SHA`, falling back to the current GitHub repository and Git HEAD.
Set `GH_TOKEN` or `GITHUB_TOKEN` to authenticate.

## OPTIONS

- **--repo OWNER/REPO**: Override the repository.
- **--sha SHA**: Override the commit SHA.
- **--description TEXT**: Description displayed with the status.
- **--target-url URL**: Accepted by the CLI, but currently not sent to GitHub.
- **-h, --help**: Show help.

## EXAMPLES

```sh
gh insitu set-status pending ci/build --description "Build running"
gh insitu set-status success ci/build
```
