---
title: Install
description: Install and initialize the GitHub CLI extension.
sidebar:
  order: 3
---

Install the [GitHub CLI](https://cli.github.com/) first, then run:

```sh
gh extension install devx-cafe/gh-insitu
gh insitu --help
```

In a repository, create a starter configuration and pre-commit hook:

```sh
gh insitu init
gh insitu run --plan static test
gh insitu run static test
```

The starter configuration uses `make build` and `make coverage`; edit
`.insitu.yml` to match your repository. `init` writes
`.git/hooks/pre-commit`, replacing an existing hook. The hook reads `.insitu.yml`
even when `init --config` writes a different configuration file.
