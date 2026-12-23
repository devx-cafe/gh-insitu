---
title: Concept
description: How InSitu organizes checks into waves.
sidebar:
  order: 2
---

InSitu is a GitHub CLI extension for running the same checks and tasks locally, in Dev Containers, In CI runners and in headless agentic AI environments.

It reads `.insitu.yml` in the current directory:

- **Defaults** provide settings inherited by checks.
- **Inventory** defines named checks and their shell commands.
- **Waves** group inventory checks for execution, sequentially or in parallel.

For example:

```yaml
defaults:
  timeout: 5m
  die-on-error: true

inventory:
  - id: build
    command: make build
  - id: test
    command: make test

waves:
  - id: verify
    parallel: true
    checks:
      - build
      - test
```

Run `gh insitu run --plan verify` to preview the wave, or
`gh insitu run verify` to execute it. Run `gh insitu task build` to execute
one inventory entry directly.
