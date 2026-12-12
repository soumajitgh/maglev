# AGENTS.md

Maglev is a Go server for the OneBusAway REST API. It loads static GTFS data
into SQLite, polls GTFS-RT feeds and keeps their data in memory, and serves
OneBusAway-compatible JSON and GTFS-RT protobuf.

<!-- This copy of AGENTS.md belongs to the docs/base branch of the fork
soumajitgh/maglev. It is not the upstream file. Keep it short: coding agents
load it in every session. -->

## This branch: `docs/base` (documentation only)

This branch is a personal documentation and learning branch in the fork
`soumajitgh/maglev`. It holds a Docusaurus site that explains the Maglev
codebase. The site is published to the fork's GitHub Pages. Nothing on this
branch is meant to go upstream.

- **Never open a pull request against upstream** (`OneBusAway/maglev`), and
  never push to the `upstream` remote. In a fork, `gh pr create` targets the
  upstream repo by default. If you ever open a PR, pass
  `--repo soumajitgh/maglev` explicitly. Do not run `/ship`, `/steward` or any
  other flow that opens or watches a PR on upstream.
- **Push only to `origin`** (`soumajitgh/maglev`), and only to this branch or
  to other docs branches.
- **Change only documentation**: `website/`, `docs/`, `AGENTS.md`, `CLAUDE.md`,
  and `.github/workflows/deploy-docs.yml`. Do not change Go code, tests,
  `gtfsdb/`, migrations, configs, the Makefile, or the other CI workflows.
- **Found a bug while you were documenting?** Do not fix it here. Tell the
  user. A real fix belongs on a new branch cut from `upstream/main`, and it
  follows `CONTRIBUTING.md`.
- **Keeping up to date**: to sync with upstream, merge `upstream/main` into
  this branch. Do not rebase commits that are already published.
- **Accuracy**: describe the code as it is now, and name the source files
  (`internal/restapi/...`). When the wiki and the code disagree, say so. The
  [maglev.wiki](https://github.com/OneBusAway/maglev/wiki) defines intended
  endpoint behavior, and
  [Maglev 1.0 Endpoint Scope](https://github.com/OneBusAway/maglev/wiki/Maglev-1.0-Endpoint-Scope)
  lists the endpoints in scope.
- `CONTRIBUTING.md` (issues, PR size, commits, review) applies to upstream
  contributions, not to this branch. Read it when you document the
  contribution process.

### Docs site

The Docusaurus app is in `website/`. Its pages are in `website/docs/`.

| Task | Command (run in `website/`) |
| --- | --- |
| Install | `npm ci` |
| Dev server | `npm start` (http://localhost:3000/maglev/) |
| Production build | `npm run build` (must pass before you push) |
| Type check | `npm run typecheck` |

- `.github/workflows/deploy-docs.yml` builds and deploys the site on every
  push to `docs/base`. The site is at https://soumajitgh.github.io/maglev/.
- `onBrokenLinks` is `throw`, so a broken internal link fails the build.

## Codebase reference

These facts about the Go code are here so the docs describe them correctly.
You may run the commands to check behavior. Do not commit code changes from
this branch.

`README.markdown` covers setup, Docker, debugging, profiling and all config
options. `loadtest/README.md` covers load testing.

### Commands

Every `go` command needs build tags, because the SQLite driver needs FTS5 to
run migrations. Without tags, `go test` fails with `no such module: fts5`.

| | CGO (faster; same as CI; needs a C compiler) | Pure Go (no C compiler) |
| --- | --- | --- |
| Tags | `-tags "sqlite_fts5 sqlite_math_functions"` with `CGO_ENABLED=1` | `-tags purego` with `CGO_ENABLED=0` |
| All tests | `make test` | `make test-pure` |
| One test | `CGO_ENABLED=1 go test -tags "sqlite_fts5 sqlite_math_functions" ./internal/restapi -run TestName` | `CGO_ENABLED=0 go test -tags purego ./internal/restapi -run TestName` |
| Build | `make build` (writes `bin/maglev`) | `make build-pure` |

- `make run` starts the server on port 4000 with `config.json` (copy it from
  `config.example.json`). The health check is `http://localhost:4000/healthz`.
- `testdata/openapi.yml` is synced from OneBusAway/sdk-config
  (`make update-openapi`). Never edit it by hand.

### How the code works

- **IDs**: API IDs join the agency ID and the entity ID as
  `{agencyID}_{codeID}`. The database stores GTFS IDs without the agency
  prefix.
- **Times**: in `stop_times`, arrival and departure times are `int64`
  nanoseconds (a `time.Duration`) from the start of the service day. They can
  be more than 24 hours, for example `25:30:00`. The API returns epoch
  milliseconds: the stored time is added to `servicedate.OffsetBase`, which is
  noon minus 12 hours in the agency's time zone, not midnight, so that days
  when daylight saving time starts or ends come out right. See
  `internal/servicedate`.
- **Nullable columns**: `sql.Null*` fields are read with helpers in
  `internal/nulls` (`StringOrEmpty`, `StringOrDefault`, and others).
- **Request parameters**: parsed by `internal/utils/api.go` and validated by
  `internal/utils/validation.go`.
- **sqlc**: `gtfsdb/db.go`, `models.go` and `query.sql.go` are generated from
  `gtfsdb/query.sql` by `make models`.
- **Schema**: `gtfsdb/schema.sql` is versioned by `schemaVersion` in
  `gtfsdb/helpers.go`, and its hashes are kept in `knownHashes` in
  `gtfsdb/helpers_test.go`.
- **Locks**: in `internal/gtfs`, `staticMutex` is always locked before
  `realTimeMutex`.
- **Real-time snapshot**: readers get real-time data from an immutable
  snapshot, without a lock. Updates build a new value. They never change the
  old one.
- **Database errors in handlers** go through `api.dbErrorResponse`.
- **Handler tests** in `internal/restapi` use `createTestApi(t)` with
  `callAPIHandler` or `serveApiAndRetrieveEndpoint` (`internal/restapi/http_test.go`).
- **Test data**: static and real-time test data come from the same agency, so
  the code that matches vehicles to trips runs.
