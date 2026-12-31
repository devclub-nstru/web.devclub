# DevClub CLI (`devclub`)

Modular native Bash (`3.2+`) CLI for querying the DevClub OS `/api/v1/catalog` API, inspecting workspace health, opening desktop panels, and running repository workflows.

## Structure

- `cli/bin/devclub` — Entrypoint with symlink-safe path resolution, global flag parsing, and command routing.
- `cli/lib/common.sh` — Exit codes, cleanup traps, color helpers, and HTTPS/loopback URL validation.
- `cli/lib/http.sh` — `curl` transport (5s connect timeout, 2 MiB size limit, HTTP status mapping) and `jq` schema validation.
- `cli/lib/output.sh` — Control-character-safe tabular formatting and `--json` output.
- `cli/lib/commands.sh` — `doctor`, collection queries (`list`/`show`), `web open`, `repo`, and `completion`.
- `cli/schema/catalog.v1.schema.json` — JSON Schema Draft 2020-12 contract for `GET /api/v1/catalog`.
- `cli/fixtures/catalog.v1.json` — Offline Schema v1 test fixture.
- `cli/completions/devclub.bash` — Bash completion script (`source <(cli/bin/devclub completion bash)`).
- `cli/tests/test.sh` — Portable unit & mock HTTP test suite.

## Requirements

- `bash` (3.2+)
- `curl`
- `jq`

## Usage

```bash
./cli/bin/devclub doctor
./cli/bin/devclub projects list --query tekron
./cli/bin/devclub projects show nst-sdc/Open-Source-Tracker-NST
./cli/bin/devclub events list --json
./cli/bin/devclub web open terminal
./cli/bin/devclub repo check
```

## Offline Testing

```bash
bash -n cli/bin/devclub cli/lib/*.sh cli/completions/devclub.bash cli/tests/test.sh
bash cli/tests/test.sh
```

## Exit Codes

- `0`: Success
- `2`: Usage / invalid arguments
- `4`: Missing dependency (`curl`, `jq`, `git`, or `npm`)
- `65`: Invalid data, non-loopback `http://` URL, schema mismatch, or missing ID
- `66`: Missing fixture or repository input
- `69`: Service unavailable / network failure
- `74`: Local I/O error
- `75`: Temporary failure (HTTP 429 rate limit or request timeout)
- `130` / `143`: Interrupted (`SIGINT` / `SIGTERM`)

Run `devclub admin` or `devclub web open admin` to open Signet-protected Studio. The default is http://localhost:3000/admin. Set `DEVCLUB_BASE_URL` to the deployed desktop origin for hosted access. Authentication stays in the browser.
