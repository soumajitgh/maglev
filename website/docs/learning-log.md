---
sidebar_position: 99
title: Learning log
---

# Learning log

A dated record of what I've read and learned in the codebase, newest first.

## 2026-12-12

- Set up this docs site (Docusaurus in `website/`, deployed to GitHub Pages
  from the `docs/base` branch of my fork).
- First look at the repository layout. See [Codebase map](./codebase-map.md).
- Learned that every `go` command needs build tags (`sqlite_fts5
  sqlite_math_functions`, or `purego`), because migrations use SQLite FTS5.
  See [Getting started](./getting-started.md).
