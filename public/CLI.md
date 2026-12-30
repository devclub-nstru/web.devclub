# devclub
## Bash CLI for DevClub OS — engineering specification and implementation handbook

**Version:** 0.1.0 reference design · **Date:** 30 December 2026  
**Audience:** DevClub developers, contributors and maintainers  
**Target:** `Heyykrishnna/web.devclub` (Next.js App Router)  
**Reviewed revision:** [34dd25f](https://github.com/Heyykrishnna/web.devclub/commit/34dd25f7a38afdbde67a1da1fac7973fe736db3ac1bc920a00d50d9b2aebc56e)  
**Status:** Proposed architecture. The standalone Bash client in Appendix A has been executed against a synthetic local fixture and a local HTTP server. The Next.js API, web terminal and production distribution are implementation work, not features claimed to be deployed today.

---

## 1. Executive summary

DevClub OS is a browser-based desktop experience rather than a Linux distribution or kernel. Its existing windows give students access to projects, resources, events, the community, a newsletter, a cloud gallery, FAQ and Trash. A CLI should turn that same product into an interface developers can use from a real terminal, automation scripts and a simulated terminal inside the website.

**Recommendation:** build two complementary clients with one command vocabulary:

1. **Native CLI:** a Bash executable named `devclub`, running locally on macOS/Linux (Windows via WSL), using curl and jq to query a versioned read-only JSON API. Maintainers can also explicitly run repository tasks like lint and build.
2. **Web terminal:** a Next.js client-side panel, interpreting the supported command grammar in TypeScript and invoking existing React window/state actions. It does not interpret Bash, run OS commands, connect to a remote shell, or call child processes.
3. **Shared contract:** one public catalog projection, stable identifiers, one documented command registry, common test fixtures and a versioned API. Data stays in the existing TypeScript modules rather than being manually maintained in multiple places.

A student should be able to discover a project, inspect its stack, find a learning resource and get a direct link without installing a full Node application. A maintainer should be able to run the exact repository checks from a single command. Both are useful independently.

### Example developer journey (after Phase 1 API release)

```bash
export DEVCLUB_BASE_URL="https://your-verified-devclub-deployment.example"
devclub doctor
devclub projects list --query react
devclub projects show devclub-nstru/ui
devclub resources list --category Git
devclub --json events list | jq '.[].title'
devclub web open projects
devclub --repo ~/code/web.devclub repo check
```

The hostname above is deliberately a placeholder: configure the actual approved deployed origin, not an invented production domain. IDs must be copied from list results; the example project identifier must match the final catalog. No credentials are needed for the proposed public read-only catalog.

## 2. What exists in your repository

The inspected repository is the new OS-style site, not the older Svelte project or an unrelated Next.js starter. Its README explicitly documents desktop shortcuts, windows, keyboard interaction, search, local preferences and the DevClub OS FAQ.

| Existing surface | Verified file / implementation | Consequence for CLI |
|---|---|---|
| App entry point | `app/page.tsx` loads newsletter issues and renders `DesktopShell` | Keep page and API separate; reuse data/service functions |
| Desktop shell | `app/components/desktop/desktop-shell.tsx`: `DesktopShell`, internal `Desktop`, `open(name: Panel)`, window status | Web terminal calls typed window action; never manipulates DOM as a fake shell |
| Panels | `app/components/panels/contents.tsx`: `Panel = Shortcut \| "Search" \| "Menu" \| "Join DevClub"`, dispatches to cards | Extend panel union deliberately for Terminal |
| Shortcuts | `app/data/content.ts`, `app/components/ui/icons.tsx` | Add Terminal icon and shortcut to existing registry, with a stable internal ID |
| Projects | `app/data/projects.ts`: `catalog`, `Project`, categories Libraries/Tools/Apps/Learning; `app/data/club.ts` | Use canonical owner/repo ID; export only reviewed display fields |
| Case studies | `app/data/case-studies.ts`, `app/data/project-walkthroughs.ts` | A later detail projection can include selected public sections, not source dumps |
| Community | `app/data/community.ts`: `members`, member and personal project types, batches and roles | Explicit approved public projection; never return raw members array |
| Events | `app/data/events.ts`: `events`, `campusToday()`, `onDay()` | Calendar logic matches Asia/Kolkata; event end date inclusive |
| Resources | `app/data/resources.ts`, `app/data/resource-lessons.ts`: resource IDs and topics | Preserve existing learning IDs; CLI links to learning guides |
| Newsletter | `app/lib/newsletter.ts`: `getNewsletterIssues()`, cache revalidation 900 seconds, timeout 4s, `fallbackIssues` | Reuse server service; expose data source/freshness after extending return metadata |
| FAQ | `app/data/faq.ts`: stable question IDs, `byId`; `app/lib/help.ts` | Existing FAQ hash `/#faq/first` is supported, generic panel hashes are proposed |
| Cloud | `app/data/cloud.ts` contains shared photo references | Don't distribute raw Drive IDs or export media until approved for public access |
| Trash and layout | `app/context/desktop-state.tsx`, `app/lib/icon-layout`, `app/data/trash.ts` | Browser-local state, not machine files; Trash must stay reversible |
| Build/testing | npm scripts `dev`, `lint`, `format:check`, `typecheck`, `build`, `start`, `test` | CLI wraps the existing scripts exactly; tests require production build and Chrome |

### Verified technology stack

| Technology | Current repo evidence | Purpose in the CLI |
|---|---|---|
| Next.js 16.5.3 | package.json | API Route Handler, website integration |
| React 19.3.1 | package.json | Browser terminal, window interactions |
| TypeScript 5 | dev dependency | Contract types and command registry |
| Tailwind 4.3.4, Motion 15 | dependencies | Match existing desktop UI, reduced-motion support |
| npm | README and scripts | Existing dev/build workflow; do not switch package managers |
| Playwright | `playwright.config.ts` | UI terminal, deep links, contract smoke tests |
| Bash 3.2+ | proposed | Portable native orchestration on Macs and Linux |
| jq and curl | proposed | Robust JSON processing and bounded HTTPS requests |

The existing site already advertises a **DevClub UI CLI** for installing UI components. Keep the website companion distinct. Do not overload `devclub add` or claim to supersede that tool. Before publishing a binary named `devclub`, confirm the naming with its maintainers; `devclub-os` is a sensible fallback if there is a collision.

## 3. Product scope

### Personas and requirements

| Persona | Requirement | Acceptance criterion |
|---|---|---|
| New contributor | Discover available projects and resources | Search by common technology and receive predictable results |
| Student | Find events, members and FAQs | No authentication for already-public approved content |
| Developer | Script a workflow | Valid JSON on stdout; diagnostics on stderr; deterministic exit codes |
| Maintainer | Validate and run the website | Same npm scripts as the README, fail on first failed check |
| Accessibility user | Use terminal without mouse | keyboard navigation, accessible output, no forced animation |
| Offline user | Open a saved snapshot | Explicit file mode works without network and does not claim data is current |

**Non-goals:** hosting arbitrary shells, running visitor code, installing OS packages automatically, bulk member-data export, secret management in Bash, writing production data from unauthenticated requests, scraping Drive or modifying GitHub remotely. Bash is the CLI orchestration layer, not a backend or kernel.

### Quality targets (proposed, not measurements)

| SLI | Target |
|---|---|
| Local help/version | p95 < 100 ms on a typical laptop |
| Cached catalog GET | p95 < 500 ms at campus-scale, measured from an Indian region |
| Uncached catalog with upstream RSS | p95 < 5 s during feed availability |
| HTTP timeout | 5 s connect, 20 s total client cap |
| Max v1 snapshot | 2 MiB; aim < 250 KiB uncompressed |
| API availability | 99.5% monthly if hosted publicly; measure first |
| Browser panel first interaction | < 200 ms for local commands after load |
| Accessibility | keyboard-only flow and reduced-motion checks; WCAG 2.2 AA as target |
| CLI release reliability | all fixture/HTTP/repo tests passing on Linux and macOS before every release |

## 4. Command design

### Grammar

```text
devclub [global flags] <domain> <action> [arguments] [domain flags]
devclub [--json] [--base-url ORIGIN] [--data-file SNAPSHOT] [--repo PATH]
```

Global flags precede the command in the MVP. A command owns its own flags; unknown flags fail instead of being silently ignored. IDs are opaque; quote search strings with spaces. `--` ends global parsing.

| Command | Behaviour | Availability |
|---|---|---|
| `devclub help`, `version`, `doctor` | usage, version, dependency report | reference client |
| `projects list --query "typescript" --category Libraries` | filter public projects by title, summary, tags and category | reference/future API |
| `projects show OWNER/REPO` | select exact canonical ID | reference/future API |
| `members list --query backend` / `members show ID` | reviewed public member directory | reference/future API |
| `events list --category Masterclass` | list curated events | reference/future API |
| `resources list --category DevOps` | discover learning resources | reference/future API |
| `newsletter list --category Systems` | list newsletter summaries | reference/future API |
| `faq list --query contribute`, `faq show first` | search and read FAQ | reference/future API |
| `web open projects` | print proposed canonical desktop panel URL | reference; hash route must be implemented |
| `repo status` | Git status in recognized checkout | reference client |
| `repo setup` | explicitly run npm ci (executes dependency lifecycle scripts; trusted checkout only) | reference client |
| `repo dev` | run npm run dev with inherited IO | reference client |
| `repo check` | lint → format:check → typecheck, fail fast | reference client |
| `repo build` | production build | reference client |
| `repo test` | production build → existing Playwright suite | reference client |
| `completion bash` | print shell completion script | reference client |
| `status`, `search`, `learn progress`, `clone`, `update`, `auth login` | further features below | roadmap, not implemented |

The reference accepts `show` for all catalog collections and `--category` for all list commands, even where a category may not exist; a missing category is treated as empty. Document common commands first. Invalid IDs return a clear not-found status. Empty list results are a successful empty array.

### Exit codes

| Code | Meaning |
|---:|---|
| 0 | success, including empty list |
| 2 | invalid command/arguments/origin |
| 4 | missing or non-unique record |
| 65 | malformed, oversized or incompatible data |
| 66 | unreadable fixture or wrong checkout |
| 69 | unavailable dependency, network failure or unexpected HTTP response |
| 74 | local I/O error |
| 75 | temporary HTTP 429/503; retry later |
| 130 / 143 | interrupted / terminated |
| other | child npm/git exit code propagated, documented separately |

Do not use exit code 1 for an empty search. Avoid ANSI formatting in JSON and redirected text. Human output is plain TSV in the reference, deliberately safe for pipelines. Enhance table layout, colors and interactive pager only after detecting a TTY and respecting `NO_COLOR`.

## 5. Architecture

```mermaid
flowchart LR
  U[Student or maintainer] --> B[Native Bash CLI]
  U --> T[Browser Terminal panel]
  B --> P[Parser and dispatcher]
  P --> C[curl + jq catalog client]
  P --> R[Local repo commands]
  C --> A[Next GET /api/v1/catalog]
  T --> W[TypeScript command registry]
  W --> L[Typed desktop actions]
  W --> S[Public catalog projection]
  A --> S
  S --> D[Existing TypeScript data modules]
  S --> N[Cached newsletter service]
  N --> RSS[Substack RSS]
  R --> G[Git and npm scripts]
```

The server's public catalog is the only network-facing boundary of Phase 1. `repo` commands run locally on the user's computer. Browser commands operate on the current desktop session via React; they never execute local shell operations. Browser localStorage and native CLI preferences are independent until an explicit synchronization feature is designed.

### Why a modular monolith first?

| Decision | Solves | Trade-off | Revisit when |
|---|---|---|---|
| Bash + jq + curl | small, readable, fast startup; no new runtime | complex parsing/persistent state cumbersome | >30 complex commands, native Windows needed, plugins or interactive TUI dominate |
| One versioned catalog endpoint | one request, simple local fixture | payload grows with content | >250 KiB typical payload or >2 MiB hard cap; introduce resource-specific pagination |
| TypeScript projection from current modules | no duplicate source of truth | publishing changes requires deploy | frequent editorial updates require validated CMS/database |
| Existing Next.js deployment | no separate service or DB | UI/API deploy together | independently measured scale/release isolation needed |
| No auth for public reads | low-friction onboarding | no private personalization | member-only features require approved auth |
| Manual, checksummed install | auditable and reversible | more steps than curl-pipe-shell | trusted signed release pipeline ready |
| Browser command registry, not remote shell | strong security and predictable UX | limited POSIX syntax | never add arbitrary privileged browser execution |
| No queue or database in MVP | less operational burden | no durable mutation workflows | submissions/editing need auth, audit and idempotency |

### Suggested repository layout

```text
web.devclub/
├── app/
│   ├── api/v1/catalog/route.ts          # proposed public read-only API
│   ├── lib/cli/catalog.ts               # proposed reviewed projection
│   ├── lib/cli/commands.ts              # proposed typed browser command grammar
│   ├── components/panels/terminal.tsx  # proposed accessible panel
│   ├── components/desktop/desktop-shell.tsx
│   ├── context/desktop-state.tsx
│   └── data/                           # existing
├── cli/
│   ├── bin/devclub                     # Bash entrypoint
│   ├── lib/                            # split once implementation grows
│   ├── fixtures/catalog.v1.json
│   ├── tests/test.sh
│   ├── completions/devclub.bash
│   └── README.md
├── docs/DEVCLUB_OS_CLI.md
├── tests/terminal.spec.ts
└── .github/workflows/cli.yml
```

Do not create many tiny libraries before the first working vertical slice. Extract HTTP, rendering, command registry, config and repo runner when you can test them independently.

## 6. Data contract and API

Use stable explicit IDs; project key = normalized GitHub owner/repo from `Project.owner` and `Project.repo`. Member ID should be a permanent public slug (not email/roll number). Event ID must eventually be an explicit stable key, not mutable title alone. Resource and FAQ IDs already exist; preserve them. Newsletter IDs come from the feed or fallback. In v1, explicit projection rather than spreading the raw object prevents leaked fields.

### GET /api/v1/catalog

```json
{
  "schemaVersion": 1,
  "data": {
    "projects": [{"id":"demo/widget","title":"Example UI","summary":"Reusable components","category":"Libraries","tags":["React"],"url":"https://github.com/demo/widget"}],
    "members": [],
    "events": [{"id":"example-event","title":"Workshop","summary":"Intro to APIs","category":"Masterclass","start":"2027-01-10"}],
    "resources": [],
    "newsletter": [],
    "faq": [{"id":"first","title":"How can I contribute?","summary":"Start with an issue."}]
  }
}
```

This is illustrative data, not actual member or event records. All collections required; each record has nonempty `id`, `title`, `summary`; optional `category`, `tags`, and per-domain fields. Stable ordering is curated source order for projects/members/resources; events chronological, newsletter newest first. Return array even if empty. Scope is public approved fields only.

| HTTP | Response |
|---|---|
| 200 | data envelope |
| 304 | future conditional GET after ETag support; reference currently expects 200 |
| 400 | invalid future query/route parameters |
| 429 | rate-limit response, Retry-After |
| 503 | service unavailable; Retry-After if known |
| 500 | generic error; no internal details |

Example error: `{"schemaVersion":1,"error":{"code":"UNAVAILABLE","message":"Try again later","requestId":"..."} }`. Never include stack frames, raw provider exceptions or secrets. For v2 resource endpoints, use `GET /api/v1/projects?limit=25&cursor=...`, a stable sort order, opaque cursor containing the last key/version, max 100, and `nextCursor`. For future writes use authenticated routes, idempotency keys and server-side authorization. No writes in v1.

### Proposed public projection — first implementation

Put this in `app/lib/cli/catalog.ts`. It is deliberately conservative: the member array remains empty until a published public-member registry is reviewed. Project, event, FAQ and resource projections must also be reviewed before the API is made public. For a private preview you can run the endpoint locally with authorized data. This code is an integration starting point grounded in observed exports, not an already-merged file.

```ts
import { catalog } from "@/app/data/projects";
import { resources } from "@/app/data/resources";
import { events } from "@/app/data/events";
import { questions } from "@/app/data/faq";
import { getNewsletterIssues } from "@/app/lib/newsletter";

type RecordV1 = {
  id: string;
  title: string;
  summary: string;
  category?: string;
  tags?: readonly string[];
  url?: string;
  start?: string;
  end?: string;
};

const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function unique(rows: RecordV1[]) {
  const seen = new Set<string>();
  for (const item of rows) {
    if (!item.id || seen.has(item.id))
      throw new Error("Invalid or duplicate catalog ID");
    seen.add(item.id);
  }
  return rows;
}

export async function getPublicCatalog() {
  const issues = await getNewsletterIssues();
  return {
    schemaVersion: 1 as const,
    data: {
      projects: unique(catalog.map((p) => ({
        id: new URL(p.owner).pathname.replace(/^\//, "") + "/" + p.repo,
        title: p.name,
        summary: p.summary,
        category: p.category,
        tags: p.tags,
        url: p.owner + "/" + p.repo,
      }))),
      // Populate only reviewed public member display fields, with stable IDs.
      members: [] as RecordV1[],
      events: unique([...events].sort((a,b) => a.start.localeCompare(b.start)).map((e) => ({
        // Replace date+slug with explicit immutable event ID before public launch.
        id: e.start + "-" + slug(e.title),
        title: e.title,
        summary: e.details,
        category: e.kind,
        start: e.start,
        end: e.end,
      }))),
      resources: unique(resources.map((r) => ({
        id: r.id, title: r.title, summary: r.summary,
        category: r.category, url: r.url,
      }))),
      newsletter: unique([...issues].sort((a,b) => b.publishedAt.localeCompare(a.publishedAt)).map((n) => ({
        id: n.id, title: n.title, summary: n.subtitle,
        category: n.category, url: n.url,
      }))),
      faq: unique(questions.map((q) => ({
        id: q.id, title: q.title, summary: q.body,
        category: q.topic,
      }))),
    },
  };
}
```

In `app/api/v1/catalog/route.ts`:

```ts
import { getPublicCatalog } from "@/app/lib/cli/catalog";

export async function GET() {
  try {
    const body = await getPublicCatalog();
    const json = JSON.stringify(body);
    if (new TextEncoder().encode(json).byteLength > 2 * 1024 * 1024) {
      return Response.json({
        schemaVersion: 1,
        error: { code: "CATALOG_TOO_LARGE", message: "Catalog unavailable." },
      }, { status: 503, headers: { "Cache-Control": "no-store" } });
    }
    return new Response(json, {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return Response.json({
      schemaVersion: 1,
      error: { code: "UNAVAILABLE", message: "Try again later." },
    }, { status: 503, headers: { "Cache-Control": "no-store", "Retry-After": "30" } });
  }
}
```

Existing Next.js config enables Cache Components, so avoid blindly using obsolete route caching assumptions. Test actual cache headers and dynamic behavior on the deployed preview. The existing newsletter getter silently falls back: before claiming live freshness, change service return type to `{issues, source: "feed" | "fallback", fetchedAt: string | null}` and adapt the existing page caller. Add optional metadata to the API and label fallback in both clients. The snapshot currently contains no timestamp, so the native file-mode output must be described as a snapshot, not fresh data.

### Integration details

- For public members, add an explicit reviewed `publicId` and optional public GitHub URL to a separate approved projection. Do not serialize email, enrollment, unpublished project details, portraits or other personal fields by default.
- Normalize and validate any outbound URL. The curated project catalog uses trusted GitHub owners; personal projects can use multiple owners, so migrate them to full repository URLs rather than inferring ownership.
- Add a published `schema/catalog-v1.json` and contract tests. Evolve v1 additively; incompatible changes get v2. Keep older CLI versions supported during a documented window.
- API handlers should not call another internal HTTP endpoint from a Server Component; share the projection/service directly.

## 7. Bash engineering fundamentals

| Concept | Why | Implementation rule |
|---|---|---|
| Shebang | select interpreter | `#!/usr/bin/env bash`; don't execute it with sh |
| Positional args | command/flag grammar | use `"$@"`, `shift`, `case` |
| Quoting | prevent splitting and globbing | quote variables including paths and queries |
| Functions | modular tasks | one responsibility per function |
| Exit status | script automation | explicit return/exit; preserve child status |
| Pipes | connect tools | enable pipefail, check failure |
| Strict mode | catch mistakes | `set -u` + pipefail and explicit errors; do not rely blindly on errexit |
| JSON | structured data | use jq with `--arg`, never interpolate into a filter |
| Temp files | bound intermediate data | mktemp + EXIT trap; private permissions |
| HTTP | stable data source | TLS verification, no redirect, connect/total timeouts, status codes |
| Signals | predictable cancellation | INT=130, TERM=143; clean temporary file |
| Environment | configurable without hardcoding | flags override environment; preserve user path |

Never use `eval "$command"`, `bash -c "$user_input"`, `source` on a downloaded config or `curl | bash`. Run argument arrays/quoted invocations with fixed executable names. Don't hide npm's stderr. Do not hardcode access tokens into the repo or shell history. `--json` is intended for catalog output; interactive npm tasks do not become JSON just because that flag is present.

### Local configuration and caching evolution

The reference resolves explicit flag > DEVCLUB_* environment > default. Add configuration later via a validated JSON file (never sourced as shell). Use `${XDG_CONFIG_HOME:-$HOME/.config}/devclub/config.json` and `${XDG_CACHE_HOME:-$HOME/.cache}/devclub/catalog-v1.json` on Linux, equivalent XDG-compatible defaults on macOS; provide configurable paths and `chmod 600` for personal settings. Store only public metadata in cache. Use atomic rename within the same directory after validation, per-origin cache keys, timestamp, stale marker and a bounded age. Avoid automatic stale fallback without telling the user. Parallel processes may safely write independent temp files; use a lock if shared updates require coordination. No automatic retries on invalid data or authorization failures; future GET retries bounded with jitter and Retry-After.

## 8. Browser terminal — UX and interaction model

### Why this is not Bash in a browser

Native Bash requires an OS process, filesystem and shell. A Next.js browser page cannot and should not grant access to them. An xterm.js terminal renderer would only paint characters; it is not a shell or sandbox. For this OS-style website, use a React terminal with a small tokenizer and typed dispatcher, no actual command execution. Start without xterm.js; if VT emulation is later needed, reconsider based on requirements.

| Browser command | Expected behaviour |
|---|---|
| `help` | list supported browser operations |
| `ls` | list available, non-trashed windows |
| `open projects` | call existing typed open action |
| `open community` | show community directory |
| `projects list --query react` | query shared catalog projection |
| `faq show first` | print answer; optional navigate to existing FAQ hash |
| `history` | show local session command history |
| `clear` | clear output only |
| `pwd` | print virtual path, e.g. /devclub; not machine path |
| `trash list` | list browser-local shortcut labels already in Trash |
| `trash restore ID` | restore one known shortcut through desktop context |
| `theme` | explain that site is intentionally light today; future setting only |
| `repo setup`, `sudo`, `rm`, `ssh`, `curl`, pipes & redirects | reject with friendly instruction to use native terminal where appropriate |

### Implementation sketch

1. Add Terminal to the icon map and shortcut list, choose position without losing persisted layouts.
2. Extend existing `Panel` via `Shortcut` once Terminal is a real shortcut; update exhaustive `sections` typing and all switch statements.
3. Create a `Terminal` component and render it from `Contents`, passing the existing `open` callback.
4. Build command tokenization (words, single/double quoted strings, escaped characters); never implement expansion, substitution, globbing, backticks or arbitrary shell operators. Reject unclosed quotes and limit input to e.g. 512 characters/32 tokens.
5. Keep output as typed entries `{kind, text}`, rendered as text, not raw HTML. Cap transient history/output (100 commands/500 lines); no telemetry on full commands.
6. Use current `useDesktop()` actions for known shortcut state. Preserve Trash's protected ID and 40-character name rules. No filesystem deletion. Handle command focus and reduced motion.
7. Generic deep links: `/#panel/projects` etc. Extend the shell's existing hash listener, map explicit lower-case slugs to a `Panel` allowlist; preserve `/#faq/<id>`. Do not execute a command from a hash string.
8. Integrate the terminal with the existing Cmd/Ctrl+K search, help desk and mobile menu; avoid keyboard conflicts. Test keyboard path through minimization, restoration and dismissal.

Illustrative dispatcher (after importing the actual Panel type):

```ts
const panels = {
  about: "About", projects: "Projects", community: "Community",
  events: "Events", resources: "Resources", newsletter: "Newsletter",
  cloud: "Cloud", faq: "FAQ", trash: "Trash",
} as const;

type Target = keyof typeof panels;
function isTarget(value: string): value is Target {
  return Object.prototype.hasOwnProperty.call(panels, value);
}

export function runOpen(args: string[], open: (name: typeof panels[Target]) => void) {
  if (args.length !== 1 || !isTarget(args[0])) {
    return { kind: "error", text: "Usage: open <panel>" } as const;
  }
  open(panels[args[0]]);
  return { kind: "success", text: "Opened " + panels[args[0]] } as const;
}
```

The existing shell uses a window array with `open`, `minimized`, and closing behavior. Reuse it instead of a parallel terminal-managed window stack. Keep command history scoped to the browser, preferably session-only; typed secrets should not be retained. Use a visible form label, `aria-live="polite"` for completed output, Ctrl+L clear within the focused terminal, Up/Down history, Tab completion, Escape behavior consistent with existing shell, and a text-only reduced-motion experience. Use the existing hand-drawn icon style and palette.

### Example experience

```text
devclub@os:~$ help
  open <panel>  projects list   resources list
  faq show      history         clear

devclub@os:~$ projects list --query typescript
  devclub-nstru/...     Project title        Summary

devclub@os:~$ open projects
  Opened Projects

devclub@os:~$ sudo anything
  Unsupported in DevClub OS. This terminal only runs DevClub commands.
```

## 9. Native installation and local verification

### Prerequisites

Bash 3.2+, curl, jq; Git, Node and npm for repository subcommands. On macOS use the system Bash or a newer installed Bash. On Windows use WSL. The existing package manager remains npm. Verify the Node version against the repo's lockfile / declared engine and set a documented version in CI; Node 24 was available in the reference test environment, but the website's required engine was not independently validated.

Save the Appendix A executable as `cli/bin/devclub`, or use the companion reference file from the ZIP (if supplied). This install is local/user-owned and explicitly initiated:

```bash
bash -n ./cli/bin/devclub
mkdir -p "$HOME/.local/bin"
# Check for an existing binary before installing; don't overwrite someone else's tool.
command -v devclub || true
install -m 0755 ./cli/bin/devclub "$HOME/.local/bin/devclub"
export PATH="$HOME/.local/bin:$PATH"
devclub --version
devclub doctor
```

Persist PATH in the correct shell profile only after confirming the user's shell; e.g. Bash login uses ~/.bash_profile or ~/.profile, zsh uses ~/.zshrc. Do not change another shell's files automatically. If name collision use `devclub-os` and update completion registration consistently.

### Fixture-first demo (no deployed API)

```bash
devclub --data-file ./catalog.fixture.json projects list
devclub --data-file ./catalog.fixture.json --json projects list --query Rust
devclub --data-file ./catalog.fixture.json faq show first
```

Use the synthetic fixture in Appendix B. The complete executable can be copied from Appendix A. Once the proposed route exists in a local checkout:

```bash
npm ci
npm run dev
# in another terminal:
export DEVCLUB_BASE_URL=http://127.0.0.1:3000
devclub --json projects list
devclub members list
devclub --repo . repo check
```

Native `web open` intentionally prints a URL; after the proposed deep-link router is in place, a user can click it. On macOS run `open "$(devclub web open projects)"`; on Linux use `xdg-open` explicitly. Do not open automatically from untrusted command input.

### Updates and distribution

Release binaries are simply readable shell scripts: no privileged install. Package `devclub`, checksum file, changelog, fixture, schema and completion under a versioned release. Verify checksums against a trusted signed release manifest (a checksum on the same compromised channel is not sufficient authentication). Publish from a protected CI tag only after review; pin CI actions by verified commit SHA, least privilege token, sign/attest releases if available. Do not download and execute arbitrary updates. Uninstall only the exact user-installed binary and its explicitly named completion file; opt-in removal of user configuration/cache separately.

## 10. Security model

| Threat | Safeguard | Verification |
|---|---|---|
| Shell injection through query or ID | fixed case dispatch, quote variables, jq --arg, no eval | malicious-looking string test returns literal search |
| Host override / SSRF | only user-specified trusted HTTPS origin or loopback HTTP; server never fetches requested URLs | reject credentials, paths, HTTP external, redirects |
| Untrusted remote JSON | response time/size cap, schema validation, controlled render | malformed JSON, duplicate JSON, unknown version tests |
| Terminal escape sequences | strip control characters in human output; JSON encoding | fixture with escape and CR characters |
| Credentials leakage | no auth in v1, no token in args/logs/cache | review public response fields |
| Private roster/photos | explicit approved projection, never raw member/Drive records | contract denylist, review publish permission |
| Browser remote shell | TypeScript allowlist, no child_process, eval or SQL passthrough | rejects sudo/rm/command substitution |
| npm dependency supply chain | trusted checkout, lockfile, npm ci only explicit | package identity check, review scripts and lockfile |
| Malicious release asset | inspect/signature verify, least-privileged install | tampered asset should fail verification |
| Accidental file deletion | no filesystem rm command, no force reset, explicit repo operations | snapshot read only, preserve unrelated files |
| Abuse / resource exhaustion | body limits, server-side rate limits, CDN public caching | 429 / 503 tests and bounded load test |

The client does not send bearer tokens at all. A user-provided HTTPS URL is a deliberate trust decision, not proof of ownership. Before adding authenticated member submissions, design OAuth/device authorization or approved sign-in flow, secure OS keychain storage, token scopes, expiry, revocation, audit logs and server-side role checks. Never paste access tokens into terminal history. Follow privacy/permission policy per resource, not just UI role labels.

## 11. System design sizing and resilience

No real usage analytics were inspected. These are explicit planning assumptions: 1,000 daily CLI users, 5 catalog reads/user/day, 250 KiB average uncompressed response, 10x peak-to-average factor, 90% CDN cache hit target.

- Requests/day = 1,000 × 5 = 5,000.
- Average GET QPS = 5,000 / 86,400 ≈ 0.058; peak ≈ 0.58 QPS.
- At 10× usage: peak ≈ 5.8 QPS; origin peak ≈ 0.58 QPS if 90% hit rate.
- Daily egress ≈ 5,000 × 250 KiB = 1,250,000 KiB ≈ 1.19 GiB before compression.
- Working set: one 250 KiB snapshot plus parsed representation; even a few concurrent builds are modest, but enforce 2 MiB hard cap and measure memory.
- Write QPS = 0 in MVP. No mutable DB, replication, queue, or sharding required.
- Future approved submission workflow with 200 updates/day and an assumed 2 KiB per record ≈ 0.39 MiB raw/day, plus indexes/audit history. A relational DB and optimistic version would be appropriate only once this feature is needed.

| Failure | Fallback/response | Recovery |
|---|---|---|
| RSS times out | existing server fallback issues; explicitly mark fallback once metadata added | cached refresh; no client storm |
| API unavailable | exit 69/75; user can explicitly use local snapshot | retry later with bounded jitter in future cache client |
| Malformed body | exit 65, do not trust new data | retain validated prior snapshot if feature added |
| Wrong project directory | exit 66; no npm execution | supply --repo path |
| npm lint failure | stop check chain; return child code | fix reported file, rerun check |
| Browser storage unavailable | show existing saveFailed feedback; maintain in-memory state | do not pretend persistence succeeded |
| Deployment mismatch | version marker and schema validation | rollback or compatible API release |
| Network surge | public CDN cache, limits and circuit breaker if upstream fails | avoid simultaneous refresh; use existing 900s newsletter revalidation |

**Observability:** collect aggregate request counts, p50/p95 latency, 4xx/5xx rate, response size, origin/cache ratio and feed/fallback ratio. Never log raw command history, secret URLs or member queries with identifying data. Alert on >2% 5xx over 10 minutes with meaningful traffic, p95 >2s for cached API, excessive fallback rate, or size nearing 2 MiB. At campus scale, simple structured deployment logs and uptime smoke tests beat a new monitoring cluster. At sustained high catalog growth, split by collection, add ETag/cursors, and measure before adopting caching infrastructure.

**Weakest current dimension:** there is no verified live public CLI API or production command telemetry. The first step is a local vertical slice and pilot, not scaling infrastructure. The next likely bottleneck is snapshot growth and RSS availability, not Bash CPU.

## 12. Test strategy and CI

Appendix C contains the actual smoke harness. The reference was run on Linux Bash 5.2.37, jq 1.7 and curl 8.14.1. It executed 21 assertions including a real local HTTP GET served by a Python mock. Mac Bash 3.2 compatibility is a design target, not a verified test result yet. ShellCheck was not installed in the test environment, so static lint must still run in CI.

| Test layer | Coverage |
|---|---|
| Bash syntax | bash -n devclub and completion script |
| Unit/fixture | list, case-insensitive query, category, exact ID, JSON output, empty result |
| Errors | unknown flags, invalid origin, missing file, malformed/unsupported schema, missing item |
| HTTP | loopback fixture response; add 429/503, redirect rejection, timeout and body-size tests |
| Repository runner | wrong package rejected; add stub npm/git tests for ordering and failed stage propagation |
| API contract | required arrays, unique ids, stable IDs, approved fields, content type, 503 envelope |
| Browser | shortcut opens Terminal, command output, history navigation, accessibility, deep links, Trash recovery |
| Cross-platform | CI Ubuntu and macOS (explicit system Bash 3.2 and newer Bash); WSL manual smoke |
| Release | verify checksum, install with isolated HOME, help/version, uninstall named path |

Example CI steps (use existing workflow conventions; resolve and pin verified action versions at implementation time):

```yaml
# Proposed .github/workflows/cli.yml
name: CLI checks
on: [pull_request, push]
permissions:
  contents: read
jobs:
  cli:
    strategy:
      matrix:
        os: [ubuntu-latest, macos-latest]
    runs-on: ${{ matrix.os }}
    steps:
      # Replace with the repository's verified pinned checkout action SHA.
      - uses: actions/checkout@v4
      - name: Verify prerequisites
        run: |
          bash --version
          jq --version
          curl --version
      - name: Bash syntax and fixture tests
        run: |
          bash -n cli/bin/devclub
          bash cli/tests/test.sh
      - name: Static analysis
        run: shellcheck cli/bin/devclub
```

The test harness in this handoff assumes executable and fixture are beside test.sh. If using the proposed repo layout, adapt those two paths to ../bin/devclub and ../fixtures/catalog.v1.json. Install missing jq/ShellCheck in CI using a reviewed runner setup, not inside every CLI invocation. Pin checkout and any setup action before merging. Run existing website checks separately:

```bash
npm ci
npm run lint
npm run format:check
npm run typecheck
npm run build
npm test
```

Playwright uses production server on port 3170 and local Chrome as currently configured. Keep the test's setup isolated from a running developer server.

## 13. Roadmap and issue-ready acceptance criteria

| Phase | Deliverable | Definition of done |
|---|---|---|
| 0 | Review contract, choose executable name | naming collision resolved, approved fields and IDs agreed |
| 1 | Native script + fixture | help, doctor, list/show, repo tasks; Linux/macOS tests pass |
| 2 | Next.js API | local API returns schema 1 from current data; no leaked fields; timeout/cache tests |
| 3 | Web Terminal window | existing desktop open action, keyboard/history, responsive layout; no real shell |
| 4 | Public preview and pilot | deep links working, two students try install/discovery, one maintainer runs check |
| 5 | Release | tagged signed/checksummed script; documentation, compatibility, rollback plan |
| 6 | Better CLI UX | pagination, explicit cache refresh, completion for options, `status`, safe Git clone preview |
| 7 | Optional authenticated features | review workflow and authorization, device auth, audit, DB migration; separate design review |

### Future commands with real value

- `devclub project clone OWNER/REPO --dry-run`: only from the approved catalog; display exact HTTPS URL and local destination; never overwrite an existing path.
- `devclub learn next --track backend`: use stable resource IDs and browser-compatible progression. Decide whether native progress is local-only or authenticated before syncing.
- `devclub submit major --draft project.json`: validate the already-defined major project intake fields; preview only; authenticated submission and maintainer review are later features.
- `devclub submit minor --draft project.json`: support many projects with name, GitHub, hosted link, status and short summary; do not write other members' dedicated tabs.
- `devclub sync --dry-run`: reconcile approved public showcase entries using a diff, no automatic publishing. Major project appears in central catalog; minor projects on individual profile.
- `devclub contribution start ID`: print issue/branch workflow, never create a remote issue/PR without explicit user action.
- `devclub update --check`: report release and compatibility only; separate explicit verified installation.

Migrate community project lifecycle values deliberately: current site supports `Scoped | Concept | Partially built`, whereas the intake document includes planned, development, prototype, MVP, live, completed, maintenance, hold and archived. Add an explicit shared status mapping and render unknown values as unpublished rather than guessing. Keep submitted metrics labeled verified/measured or unverified/target, and prefer a moderated pull request before public display.

## 14. Implementation checklist

- [ ] Confirm correct repository and binary name.
- [ ] Create fixture and execute reference locally.
- [ ] Add stable approved IDs; validate uniqueness.
- [ ] Review public projections with data owners.
- [ ] Add API route and run local contract tests.
- [ ] Implement browser Terminal and allowlisted commands.
- [ ] Add proposed panel hash deep links while retaining FAQ hashes.
- [ ] Verify public API only exposes approved fields.
- [ ] Run all existing repo checks and both CLI environments.
- [ ] Pilot with students; measure latency and failures.
- [ ] Choose release host, sign and document the installer.
- [ ] Publish only after review.

## 15. Primary references

### Repository (private, access required)

- [Reviewed repository revision](https://github.com/Heyykrishnna/web.devclub/tree/34dd25f7a38afdbde67a1da1fac7973fe736db3ac1bc920a00d50d9b2aebc56e)
- [README](https://github.com/Heyykrishnna/web.devclub/blob/main/README.md)
- [package.json](https://github.com/Heyykrishnna/web.devclub/blob/main/package.json)
- [Desktop shell](https://github.com/Heyykrishnna/web.devclub/blob/main/app/components/desktop/desktop-shell.tsx)
- [Panel routing](https://github.com/Heyykrishnna/web.devclub/blob/main/app/components/panels/contents.tsx)
- [Desktop state](https://github.com/Heyykrishnna/web.devclub/blob/main/app/context/desktop-state.tsx)
- [Project catalog](https://github.com/Heyykrishnna/web.devclub/blob/main/app/data/projects.ts)
- [Resource data](https://github.com/Heyykrishnna/web.devclub/blob/main/app/data/resources.ts)
- [Newsletter service](https://github.com/Heyykrishnna/web.devclub/blob/main/app/lib/newsletter.ts)
- [Playwright configuration](https://github.com/Heyykrishnna/web.devclub/blob/main/playwright.config.ts)

### Engineering docs

- [GNU Bash reference manual](https://www.gnu.org/software/bash/manual/bash.html)
- [curl command-line manual](https://curl.se/docs/manpage.html)
- [jq manual](https://jqlang.org/manual/)
- [Next.js Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers)
- [Next.js Backend for Frontend](https://nextjs.org/docs/app/guides/backend-for-frontend)
- [Next.js Caching](https://nextjs.org/docs/app/getting-started/caching)
- [ShellCheck](https://github.com/koalaman/shellcheck)
- [Bats testing](https://bats-core.readthedocs.io/)
- [CLI Guidelines](https://clig.dev/)

---

## Appendix A — runnable Bash reference (copy into executable devclub)

The following is the exact script tested in the sandbox. The proposed website endpoint must be implemented before the online catalog commands work against DevClub OS. The output of `web open` is a proposed URL; implement the hash routing first.


```bash
#!/usr/bin/env bash
# DevClub OS CLI reference implementation. Bash 3.2+.
set -u
set -o pipefail

VERSION=0.1.0
BASE_URL=${DEVCLUB_BASE_URL:-}
DATA_FILE=${DEVCLUB_DATA_FILE:-}
FORMAT=text
QUERY=
CATEGORY=
ROOT=${DEVCLUB_REPO:-.}
NO_COLOR=${NO_COLOR:-}
TMP_BODY=

cleanup() {
  if [[ -n "$TMP_BODY" ]]; then rm -f -- "$TMP_BODY"; fi
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

fail() {
  local code=$1; shift
  printf 'devclub: %s\n' "$*" >&2
  exit "$code"
}
need() { command -v "$1" >/dev/null 2>&1 || fail 69 "Missing dependency: $1"; }
usage() {
  cat <<'HELP'
devclub 0.1.0 — DevClub OS companion

Usage: devclub [global options] <command> [arguments]
  help | version | doctor
  projects list [--query TEXT] [--category NAME]
  projects show OWNER/REPO
  members list [--query TEXT]
  members show ID
  events list [--query TEXT] [--category NAME]
  resources list [--query TEXT] [--category NAME]
  newsletter list [--query TEXT] [--category NAME]
  faq list [--query TEXT]
  faq show ID
  web open <about|projects|community|events|resources|newsletter|cloud|faq>
  repo status | setup | dev | check | build | test
  completion bash

Global options (before command):
  --base-url URL    HTTPS deployment origin, or loopback HTTP for development
  --data-file FILE  Local API snapshot; no network access
  --repo PATH       DevClub website checkout; default current directory
  --json           Emit JSON for catalog commands
  --no-color       Disable optional styling
  -h, --help       Show help
  -V, --version    Show version

Set DEVCLUB_BASE_URL, DEVCLUB_DATA_FILE or DEVCLUB_REPO for defaults.
HELP
}

require_value() {
  [[ $# -ge 2 && -n "$2" && "$2" != --* ]] || fail 2 "Missing value for $1"
}

validate_origin() {
  # Origin only, no credentials, path, fragments, query or redirects.
  if [[ "$BASE_URL" =~ ^https://[a-zA-Z0-9][a-zA-Z0-9.-]*(:[0-9]{1,5})?$ ||
        "$BASE_URL" =~ ^http://(localhost|127[.]0[.]0[.]1)(:[0-9]{1,5})?$ ]]; then
    return 0
  fi
  fail 2 'Set --base-url to a trusted HTTPS origin (no trailing slash), or loopback HTTP.'
}

get_snapshot() {
  need jq
  if [[ -n "$DATA_FILE" ]]; then
    [[ -f "$DATA_FILE" && -r "$DATA_FILE" ]] || fail 66 'Snapshot not readable.'
    TMP_BODY=$(mktemp "${TMPDIR:-/tmp}/devclub.XXXXXX") || fail 74 'Cannot create temp file.'
    cp -- "$DATA_FILE" "$TMP_BODY" || fail 74 'Cannot copy snapshot.'
  else
    need curl
    validate_origin
    TMP_BODY=$(mktemp "${TMPDIR:-/tmp}/devclub.XXXXXX") || fail 74 'Cannot create temp file.'
    local status
    status=$(curl --disable --silent --show-error --connect-timeout 5 --max-time 20 \
      --max-filesize 2097152 --proto '=https,http' \
      --header 'Accept: application/json' --output "$TMP_BODY" \
      --write-out '%{http_code}' -- "$BASE_URL/api/v1/catalog") || fail 69 'Network request failed.'
    case "$status" in
      200) ;;
      429|503) fail 75 "Service temporarily unavailable (HTTP $status); try later." ;;
      *) fail 69 "Unexpected HTTP $status." ;;
    esac
  fi
  local bytes
  bytes=$(wc -c < "$TMP_BODY") || fail 74 'Cannot read snapshot.'
  [[ "$bytes" -le 2097152 ]] || fail 65 'Snapshot exceeds 2 MiB.'
  # jq -s rejects concatenated JSON documents via the length check.
  jq -e -s 'length == 1 and (.[0] |
    type == "object" and .schemaVersion == 1 and
    (.data | type == "object") and
    ([.data.projects,.data.members,.data.events,.data.resources,.data.newsletter,.data.faq]
      | all(type == "array" and all(.[]; type == "object" and (.id|type=="string") and (.title|type=="string") and (.summary|type=="string")))))' \
    "$TMP_BODY" >/dev/null 2>&1 || fail 65 'Invalid or unsupported API snapshot.'
}

render_rows() {
  if [[ "$FORMAT" == json ]]; then
    printf '%s\n' "$1"
  else
    # TSV escapes control characters in strings; remove any remaining terminal escapes.
    printf '%s\n' "$1" | jq -r '.[] | [.id,.title,.summary] | map(gsub("[[:cntrl:]]"; " ")) | @tsv' ||
      fail 65 'Cannot render catalog.'
  fi
}

catalog_cmd() {
  local collection=$1 action=${2:-}; shift
  [[ $# -ge 1 ]] || fail 2 "Use $collection list or show."
  shift
  case "$action" in
    list)
      while [[ $# -gt 0 ]]; do
        case "$1" in
          --query) require_value "$@"; QUERY=$2; shift 2 ;;
          --category) require_value "$@"; CATEGORY=$2; shift 2 ;;
          --help|-h) usage; return ;;
          *) fail 2 "Unknown option: $1" ;;
        esac
      done
      get_snapshot
      local rows
      rows=$(jq --arg c "$collection" --arg q "$QUERY" --arg cat "$CATEGORY" '
        [.data[$c][] | select(
          ((.title + " " + .summary + " " + ((.tags // [])|join(" "))) | ascii_downcase | contains($q|ascii_downcase))
          and ($cat == "" or ((.category // "")|ascii_downcase) == ($cat|ascii_downcase)))]' "$TMP_BODY") ||
        fail 65 'Cannot filter catalog.'
      render_rows "$rows"
      ;;
    show)
      [[ $# -eq 1 && -n "$1" ]] || fail 2 "Use $collection show ID."
      get_snapshot
      local record
      record=$(jq -c --arg c "$collection" --arg id "$1" '[.data[$c][] | select(.id == $id)]' "$TMP_BODY") ||
        fail 65 'Cannot read catalog.'
      [[ $(printf '%s\n' "$record" | jq 'length') -eq 1 ]] || fail 4 'No unique matching item.'
      if [[ "$FORMAT" == json ]]; then
        printf '%s\n' "$record" | jq '.[0]'
      else
        render_rows "$record"
      fi
      ;;
    *) fail 2 "Unknown action: $action" ;;
  esac
}

check_repo() {
  need git; need npm; need node; need jq
  cd -- "$ROOT" || fail 66 'Cannot enter checkout.'
  [[ -f package.json && -f package-lock.json ]] || fail 66 'Not the DevClub website checkout.'
  jq -e '.name == "web-devclub" and (.scripts.dev|type=="string")' package.json >/dev/null ||
    fail 66 'Expected the web-devclub package.'
}

repo_cmd() {
  [[ $# -eq 1 ]] || fail 2 'Specify one repo action.'
  check_repo
  case "$1" in
    status) git status --short --branch || exit $? ;;
    setup) npm ci || exit $? ;;
    dev) exec npm run dev ;;
    check)
      npm run lint && npm run format:check && npm run typecheck || exit $?
      ;;
    build) npm run build || exit $? ;;
    test) npm run build && npm test || exit $? ;;
    *) fail 2 "Unknown repo action: $1" ;;
  esac
}

web_open() {
  [[ $# -eq 1 ]] || fail 2 'Use web open PANEL.'
  validate_origin
  local url
  case "$1" in
    about|projects|community|events|resources|newsletter|cloud|faq)
      # Requires proposed hash router; no deep links are assumed to exist today.
      url="$BASE_URL/#panel/$1" ;;
    *) fail 2 'Unknown panel.' ;;
  esac
  # Printing the URL is safe and script-friendly. Opening is deliberately explicit.
  printf '%s\n' "$url"
}

doctor() {
  local cmd missing=0
  printf 'DevClub CLI %s | Bash %s\n' "$VERSION" "$BASH_VERSION"
  for cmd in curl jq git node npm; do
    if command -v "$cmd" >/dev/null 2>&1; then
      printf 'OK      %s\n' "$cmd"
    else
      printf 'MISSING %s\n' "$cmd"
      case "$cmd" in curl|jq) missing=1 ;; esac
    fi
  done
  [[ "$missing" -eq 0 ]] || return 69
}
completion() {
  cat <<'COMP'
_devclub_complete() {
  local cur prev
  COMPREPLY=()
  cur="${COMP_WORDS[COMP_CWORD]}"
  prev="${COMP_WORDS[COMP_CWORD-1]}"
  case "$prev" in
    devclub) COMPREPLY=( $(compgen -W 'help version doctor projects members events resources newsletter faq web repo completion --json --base-url --data-file --repo --no-color' -- "$cur") ) ;;
    projects|members|events|resources|newsletter|faq) COMPREPLY=( $(compgen -W 'list show' -- "$cur") ) ;;
    repo) COMPREPLY=( $(compgen -W 'status setup dev check build test' -- "$cur") ) ;;
    web) COMPREPLY=( $(compgen -W 'open' -- "$cur") ) ;;
    open) COMPREPLY=( $(compgen -W 'about projects community events resources newsletter cloud faq' -- "$cur") ) ;;
    completion) COMPREPLY=( $(compgen -W 'bash' -- "$cur") ) ;;
  esac
}
complete -F _devclub_complete devclub
COMP
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --json) FORMAT=json; shift ;;
    --no-color) NO_COLOR=1; shift ;;
    --base-url) require_value "$@"; BASE_URL=$2; shift 2 ;;
    --data-file) require_value "$@"; DATA_FILE=$2; shift 2 ;;
    --repo) require_value "$@"; ROOT=$2; shift 2 ;;
    -h|--help) usage; exit 0 ;;
    -V|--version) printf '%s\n' "$VERSION"; exit 0 ;;
    --) shift; break ;;
    -*) fail 2 "Unknown global flag: $1" ;;
    *) break ;;
  esac
done
if [[ $# -eq 0 ]]; then usage; exit 0; fi
cmd=$1; shift
case "$cmd" in
  help) usage ;;
  version) printf '%s\n' "$VERSION" ;;
  doctor) doctor ;;
  projects|members|events|resources|newsletter|faq) catalog_cmd "$cmd" "$@" ;;
  repo) repo_cmd "$@" ;;
  web) [[ ${1:-} == open ]] || fail 2 'Use web open PANEL.'; shift; web_open "$@" ;;
  completion) [[ $# -eq 1 && "$1" == bash ]] || fail 2 'Use completion bash.'; completion ;;
  *) fail 2 "Unknown command: $cmd. Run devclub help." ;;
esac
```

## Appendix B — synthetic catalog.fixture.json

```json
{
  "schemaVersion": 1,
  "data": {
    "projects": [
      {"id":"demo/widget","title":"Example UI","summary":"Reusable React components","category":"Libraries","tags":["React","TypeScript"]},
      {"id":"demo/worker","title":"Example Worker","summary":"Background jobs","category":"Tools","tags":["Rust"]}
    ],
    "members":[{"id":"example-member","title":"Example Member","summary":"Backend engineering"}],
    "events":[{"id":"example-event","title":"Example Workshop","summary":"Intro to APIs","category":"Masterclass","start":"2027-01-10"}],
    "resources":[{"id":"git","title":"Learn Git","summary":"Practice branching","category":"Git"}],
    "newsletter":[{"id":"example-issue","title":"Example Dispatch","summary":"Systems newsletter","category":"Systems"}],
    "faq":[{"id":"first","title":"How can I contribute?","summary":"Start with an issue."}]
  }
}
```

## Appendix C — executed test.sh

```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
cli="$PWD/devclub"
fixture="$PWD/catalog.fixture.json"
pass=0

assert_code() {
  local want=$1; shift
  local got=0
  "$@" >"$tmp/out" 2>"$tmp/err" || got=$?
  if [[ "$got" != "$want" ]]; then
    printf 'FAIL expected %s got %s: %s\n' "$want" "$got" "$*" >&2
    cat "$tmp/err" >&2; exit 1
  fi
  pass=$((pass+1))
}
assert_code 0 "$cli" --version
grep -qx '0.1.0' "$tmp/out"
assert_code 0 "$cli" --help
assert_code 0 "$cli" --data-file "$fixture" --json projects list
jq -e 'length==2' "$tmp/out" >/dev/null
assert_code 0 "$cli" --data-file "$fixture" --json projects list --query rust --category Tools
jq -e 'length==1 and .[0].id=="demo/worker"' "$tmp/out" >/dev/null
assert_code 0 "$cli" --data-file "$fixture" --json projects list --query '[] | error("oops")'
jq -e 'length==0' "$tmp/out" >/dev/null
assert_code 0 "$cli" --data-file "$fixture" --json projects show demo/widget
jq -e '.id=="demo/widget"' "$tmp/out" >/dev/null
assert_code 4 "$cli" --data-file "$fixture" projects show not-found
assert_code 2 "$cli" projects list --query
assert_code 2 "$cli" projects
assert_code 2 "$cli" --base-url http://example.org projects list
assert_code 2 "$cli" --base-url 'https://example.org/path' web open projects
assert_code 66 "$cli" --data-file "$tmp/missing" projects list
printf 'not json' >"$tmp/bad.json"
assert_code 65 "$cli" --data-file "$tmp/bad.json" projects list
jq '.schemaVersion=2' "$fixture" >"$tmp/v2.json"
assert_code 65 "$cli" --data-file "$tmp/v2.json" projects list
cat "$fixture" "$fixture" >"$tmp/two.json"
assert_code 65 "$cli" --data-file "$tmp/two.json" projects list
assert_code 0 "$cli" --data-file "$fixture" --json faq show first
jq -e '.id=="first"' "$tmp/out" >/dev/null
assert_code 0 "$cli" --base-url https://example.org web open projects
grep -qx 'https://example.org/#panel/projects' "$tmp/out"
assert_code 2 "$cli" --base-url https://example.org web open 'foo;echo hi'
assert_code 0 "$cli" completion bash
bash -n "$tmp/out"
assert_code 66 "$cli" --repo "$tmp" repo status
# Local fake API and exact HTTP status handling (no external network).
python3 - "$fixture" "$tmp/port" <<'PY' &
import http.server, pathlib, sys
fixture = pathlib.Path(sys.argv[1]).read_bytes()
class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path != '/api/v1/catalog':
            self.send_error(404); return
        self.send_response(200)
        self.send_header('Content-Type','application/json')
        self.send_header('Content-Length',str(len(fixture)))
        self.end_headers(); self.wfile.write(fixture)
    def log_message(self,*args): pass
server = http.server.HTTPServer(('127.0.0.1',0),Handler)
pathlib.Path(sys.argv[2]).write_text(str(server.server_port))
server.serve_forever()
PY
pid=$!
trap 'kill "$pid" 2>/dev/null || true; rm -rf -- "$tmp"' EXIT
for i in {1..50}; do [[ -s "$tmp/port" ]] && break; sleep .1; done
[[ -s "$tmp/port" ]]
assert_code 0 "$cli" --base-url "http://127.0.0.1:$(cat "$tmp/port")" --json projects list
jq -e 'length==2' "$tmp/out" >/dev/null
printf '%s checks passed\n' "$pass"
```

**Reference verification:** 21 checks passed on the Linux test environment. No production website or GitHub repository was modified.
