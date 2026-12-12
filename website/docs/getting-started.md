---
sidebar_position: 2
title: Getting started
---

# Getting started

## Run the server

1. Install Go (see `go.mod` for the version).
2. Copy `config.example.json` to `config.json` and fill in the values.
3. Run `make run`. It builds the server and starts it on port 4000.
4. Open http://localhost:4000/healthz to check that it is up.

Docker works too. See the Docker section of `README.markdown`.

## Build tags

Every `go` command needs build tags. Migrations use SQLite's FTS5 full-text
search, and the driver includes it only when you build with the right tags.
Without them, tests fail with `no such module: fts5`.

| | Fast mode (CGO, needs a C compiler) | Compatible mode (pure Go) |
| --- | --- | --- |
| Driver | `github.com/mattn/go-sqlite3` | `modernc.org/sqlite` |
| Tags | `-tags "sqlite_fts5 sqlite_math_functions"`, `CGO_ENABLED=1` | `-tags purego`, `CGO_ENABLED=0` |
| All tests | `make test` | `make test-pure` |
| Build | `make build` | `make build-pure` |

Run a single test:

```bash
CGO_ENABLED=1 go test -tags "sqlite_fts5 sqlite_math_functions" ./internal/restapi -run TestName
```

## Useful Makefile targets

| Target | What it does |
| --- | --- |
| `make run` | Build and run with the test API key `test` |
| `make watch` | Live reload with Air |
| `make models` | Regenerate Go code from `gtfsdb/query.sql` with sqlc |
| `make coverage` | Run tests and write an HTML coverage report |
| `make check-openapi` | Check that `testdata/openapi.yml` matches upstream |
