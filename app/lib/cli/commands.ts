import type { Panel } from "@/app/components/panels/contents";
import type { DesktopItem } from "@/app/lib/icon-layout";
import type { Shortcut } from "@/app/components/ui/icons";
import { trashFiles } from "@/app/data/trash";
import type {
  CatalogCollection,
  CatalogV1,
  RecordV1,
} from "@/app/lib/cli/catalog";

export type TerminalTone = "default" | "muted" | "accent" | "success" | "error";

export type TerminalLine = {
  id: number;
  text: string;
  tone: TerminalTone;
};

export type TerminalContext = {
  items: readonly DesktopItem[];
  history: readonly string[];
  loadCatalog: () => Promise<CatalogV1>;
  open: (panel: Panel) => void;
  restore: (id?: Shortcut) => void;
  clear: () => void;
};

export type CommandResult = {
  exitCode: number;
  lines: Omit<TerminalLine, "id">[];
  clear?: boolean;
};

const MAX_INPUT_LENGTH = 2048;
const MAX_TOKENS = 128;

export const ADMIN_BOOTSTRAP_COMMAND =
  "devclub-studio bootstrap --runtime nextjs-16 --bundler turbopack --compiler react-19 --mode production --auth signet-oidc --pkce s256 --jwks rs256 --session-store postgres-16 --connection-pool 64 --isolation serializable --migration-strategy zero-downtime --cache redis-7 --eviction adaptive-lfu --rate-limit sliding-window --token-rotation strict --grace-window 10s --cookie-scope host-only --csp strict-dynamic --frame-ancestors none --csrf origin-verify --schema-validator zod-v4 --max-payload 4MiB --media-store postgres-bytea --image-codec sharp-webp --reverse-proxy caddy-tls --transport http3-quic --compression brotli:11 --crdt-sync yjs-hocuspocus --worker-queue bullmq --retry-policy exponential-jitter --max-retries 16 --circuit-breaker half-open --deadlock-detection enabled --hash-function blake3 --encryption aes-256-gcm --signing ed25519 --telemetry opentelemetry --metrics prometheus --tracing distributed --profile cpu,memory,io,network --audit-trail immutable --reproducible --verify-invariants --verify-on-completion --output-format json --output ./artifacts/studio-session.json --strict --verbose";

const COLLECTIONS: readonly CatalogCollection[] = [
  "projects",
  "members",
  "events",
  "resources",
  "newsletter",
  "faq",
];

const PANEL_ALIASES: Record<string, Panel> = {
  about: "About",
  projects: "Projects",
  events: "Events",
  resources: "Resources",
  terminal: "Terminal",
  community: "Community",
  newsletter: "Newsletter",
  cloud: "Cloud",
  faq: "FAQ",
  help: "FAQ",
  trash: "Trash",
  search: "Search",
  menu: "Menu",
  join: "Join DevClub",
  "join-devclub": "Join DevClub",
};

const TOP_COMMANDS = [
  "help",
  "version",
  "doctor",
  "ls",
  "pwd",
  "whoami",
  "history",
  "clear",
  "theme",
  "open",
  "web",
  "trash",
  ...COLLECTIONS,
] as const;

type TokenResult =
  { ok: true; tokens: string[] } | { ok: false; error: string };

export function tokenizeCommand(raw: string): TokenResult {
  if (raw.length > MAX_INPUT_LENGTH) {
    return {
      ok: false,
      error: `Input exceeds ${MAX_INPUT_LENGTH} characters.`,
    };
  }

  const tokens: string[] = [];
  let current = "";
  let inToken = false;
  let quote: "'" | '"' | null = null;
  let escaped = false;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (escaped) {
      current += ch;
      escaped = false;
      inToken = true;
      continue;
    }

    if (quote === "'") {
      if (ch === "'") {
        quote = null;
      } else {
        current += ch;
      }
      inToken = true;
      continue;
    }

    if (quote === '"') {
      if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        quote = null;
      } else {
        current += ch;
      }
      inToken = true;
      continue;
    }

    if (ch === "\\") {
      escaped = true;
      inToken = true;
      continue;
    }

    if (ch === "'" || ch === '"') {
      quote = ch;
      inToken = true;
      continue;
    }

    if (
      ch === "|" ||
      ch === ">" ||
      ch === "<" ||
      ch === ";" ||
      ch === "&" ||
      ch === "`" ||
      (ch === "$" && raw[i + 1] === "(")
    ) {
      return {
        ok: false,
        error:
          "Shell pipelines, redirections, and command substitutions are disabled in Browser Terminal. Use cli/bin/devclub in your shell for POSIX pipelines.",
      };
    }

    if (/\s/.test(ch)) {
      if (inToken) {
        tokens.push(current);
        current = "";
        inToken = false;
      }
      continue;
    }

    current += ch;
    inToken = true;
  }

  if (escaped || quote !== null) {
    return { ok: false, error: "Unclosed quote or trailing escape." };
  }

  if (inToken) {
    tokens.push(current);
  }

  if (tokens.length > MAX_TOKENS) {
    return {
      ok: false,
      error: `Command exceeds ${MAX_TOKENS} arguments.`,
    };
  }

  return { ok: true, tokens };
}

function line(text: string, tone: TerminalTone = "default") {
  return { text, tone };
}

function isCollection(value: string): value is CatalogCollection {
  return (COLLECTIONS as readonly string[]).includes(value);
}

function formatRecordTable(
  rows: readonly RecordV1[],
): Omit<TerminalLine, "id">[] {
  if (!rows.length) {
    return [line("No matching records found.", "muted")];
  }
  const idWidth = Math.min(
    32,
    Math.max(4, ...rows.map((row) => row.id.length)),
  );
  const categoryWidth = Math.min(
    18,
    Math.max(8, ...rows.map((row) => (row.category ?? "-").length)),
  );
  const header = `${"ID".padEnd(idWidth)}  ${"CATEGORY".padEnd(categoryWidth)}  TITLE`;
  const rule = `${"-".repeat(idWidth)}  ${"-".repeat(categoryWidth)}  -----`;
  return [
    line(header, "accent"),
    line(rule, "muted"),
    ...rows.map((row) => {
      const id =
        row.id.length > idWidth ? `${row.id.slice(0, idWidth - 1)}…` : row.id;
      const cat = row.category ?? "-";
      const category =
        cat.length > categoryWidth
          ? `${cat.slice(0, categoryWidth - 1)}…`
          : cat;
      return line(
        `${id.padEnd(idWidth)}  ${category.padEnd(categoryWidth)}  ${row.title}`,
      );
    }),
  ];
}

function formatRecordDetail(record: RecordV1): Omit<TerminalLine, "id">[] {
  const out: Omit<TerminalLine, "id">[] = [
    line(record.title, "accent"),
    line(`ID:       ${record.id}`, "muted"),
  ];
  if (record.category) out.push(line(`Category: ${record.category}`, "muted"));
  if (record.start) out.push(line(`Start:    ${record.start}`, "muted"));
  if (record.end) out.push(line(`End:      ${record.end}`, "muted"));
  if (record.tags?.length) {
    out.push(line(`Tags:     ${record.tags.join(", ")}`, "muted"));
  }
  if (record.url) out.push(line(`URL:      ${record.url}`, "success"));
  out.push(line(""));
  out.push(line(record.summary));
  return out;
}

function helpLines(): Omit<TerminalLine, "id">[] {
  return [
    line("DevClub OS Terminal — typed command interface", "accent"),
    line(""),
    line("COLLECTIONS", "accent"),
    line(
      "  projects | members | events | resources | newsletter | faq",
      "default",
    ),
    line("    <collection> list [--query <term>] [--category <name>] [--json]"),
    line("    <collection> show <id> [--json]"),
    line(""),
    line("DESKTOP & SYSTEM", "accent"),
    line("  open <panel>                Open a DevClub OS window"),
    line("  web open <panel>            Alias for open <panel>"),
    line("  ls                          List desktop shortcuts and status"),
    line("  trash list                  Inspect trashed shortcuts and archive"),
    line("  trash restore <name|--all>  Restore trashed desktop shortcuts"),
    line("  doctor                      Inspect catalog API and client status"),
    line("  history                     Show command history in this session"),
    line("  theme                       Show DevClub OS palette tokens"),
    line("  pwd | whoami | version      Session info"),
    line("  clear                       Clear terminal screen (or Ctrl+L)"),
    line("  help                        Show this help"),
    line(""),
    line("SHORTCUTS", "muted"),
    line(
      "  Tab autocomplete · Up/Down history · Ctrl+L clear · Ctrl+C cancel",
      "muted",
    ),
  ];
}

function parseCollectionListFlags(args: readonly string[]):
  | {
      ok: true;
      query: string;
      category: string;
      json: boolean;
    }
  | { ok: false; error: string } {
  let query = "";
  let category = "";
  let json = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--json") {
      json = true;
    } else if (arg === "--query" || arg === "-q") {
      const value = args[i + 1];
      if (!value) {
        return { ok: false, error: `Missing value for ${arg}.` };
      }
      query = value.toLowerCase();
      i++;
    } else if (arg.startsWith("--query=")) {
      query = arg.slice("--query=".length).toLowerCase();
    } else if (arg === "--category" || arg === "-c") {
      const value = args[i + 1];
      if (!value) {
        return { ok: false, error: `Missing value for ${arg}.` };
      }
      category = value.toLowerCase();
      i++;
    } else if (arg.startsWith("--category=")) {
      category = arg.slice("--category=".length).toLowerCase();
    } else {
      return { ok: false, error: `Unknown flag or argument: ${arg}` };
    }
  }

  return { ok: true, query, category, json };
}

export async function runTerminalCommand(
  rawInput: string,
  context: TerminalContext,
): Promise<CommandResult> {
  const parsed = tokenizeCommand(rawInput.trim());
  if (!parsed.ok) {
    return { exitCode: 2, lines: [line(`devclub: ${parsed.error}`, "error")] };
  }

  const tokens = parsed.tokens;
  if (!tokens.length) {
    return { exitCode: 0, lines: [] };
  }

  const [head, ...rest] = tokens;
  const cmd = head.toLowerCase();

  if (
    cmd === "help" ||
    cmd === "--help" ||
    cmd === "-h" ||
    rest.includes("--help") ||
    rest.includes("-h")
  ) {
    return { exitCode: 0, lines: helpLines() };
  }

  if (cmd === "clear") {
    context.clear();
    return { exitCode: 0, lines: [], clear: true };
  }

  if (cmd === "version" || cmd === "--version" || cmd === "-v") {
    return {
      exitCode: 0,
      lines: [line("devclub-os-cli 1.0.0 (browser)", "default")],
    };
  }

  if (cmd === "pwd") {
    return { exitCode: 0, lines: [line("/Users/devclub")] };
  }

  if (cmd === "whoami") {
    return { exitCode: 0, lines: [line("devclub")] };
  }

  if (cmd === "theme") {
    return {
      exitCode: 0,
      lines: [
        line("DevClub OS Theme Tokens", "accent"),
        line("  paper:     #f9faf4"),
        line("  ink:       #1b2119"),
        line("  tangerine: #ffb34d"),
        line("  terminal:  #1f1c1d"),
      ],
    };
  }

  if (cmd === "history") {
    if (!context.history.length) {
      return {
        exitCode: 0,
        lines: [line("No commands recorded yet.", "muted")],
      };
    }
    return {
      exitCode: 0,
      lines: context.history.map((entry, idx) =>
        line(`${String(idx + 1).padStart(4)}  ${entry}`),
      ),
    };
  }

  if (cmd === "ls") {
    const active = context.items.filter((item) => !item.trashed);
    const trashed = context.items.filter((item) => item.trashed);
    const lines: Omit<TerminalLine, "id">[] = [
      line("Desktop shortcuts", "accent"),
      ...active.map((item) =>
        line(
          `  ${item.id.toLowerCase().padEnd(14)} (${item.name})  [col ${item.cell.column}, row ${item.cell.row}]`,
        ),
      ),
    ];
    if (trashed.length) {
      lines.push(line(""));
      lines.push(line(`Trashed (${trashed.length})`, "muted"));
      for (const item of trashed) {
        lines.push(line(`  ${item.id.toLowerCase()} (${item.name})`, "muted"));
      }
    }
    return { exitCode: 0, lines };
  }

  if (cmd === "open" || (cmd === "web" && rest[0] === "open")) {
    const target = (cmd === "web" ? rest[1] : rest[0])?.toLowerCase();
    if (!target) {
      return {
        exitCode: 2,
        lines: [
          line(
            "Usage: open <panel>  (e.g. open projects, open newsletter)",
            "error",
          ),
        ],
      };
    }
    const panel = PANEL_ALIASES[target];
    if (!panel) {
      return {
        exitCode: 65,
        lines: [
          line(
            `Unknown panel "${target}". Available: ${Object.keys(PANEL_ALIASES).join(", ")}`,
            "error",
          ),
        ],
      };
    }
    context.open(panel);
    return {
      exitCode: 0,
      lines: [line(`Opened ${panel} window.`, "success")],
    };
  }

  if (cmd === "trash") {
    const sub = rest[0]?.toLowerCase() ?? "list";
    const trashedShortcuts = context.items.filter((item) => item.trashed);

    if (sub === "list") {
      const lines: Omit<TerminalLine, "id">[] = [
        line(`Trashed shortcuts (${trashedShortcuts.length})`, "accent"),
      ];
      if (!trashedShortcuts.length) {
        lines.push(line("  None", "muted"));
      } else {
        for (const item of trashedShortcuts) {
          lines.push(line(`  ${item.id.toLowerCase()} (${item.name})`));
        }
      }
      lines.push(line(""));
      lines.push(line(`Read-only archive (${trashFiles.length})`, "accent"));
      for (const file of trashFiles) {
        lines.push(line(`  ${file.name}  [${file.section}]`, "muted"));
      }
      return { exitCode: 0, lines };
    }

    if (sub === "restore") {
      const target = rest[1]?.toLowerCase();
      if (!target) {
        return {
          exitCode: 2,
          lines: [line("Usage: trash restore <shortcut|--all>", "error")],
        };
      }
      if (target === "--all") {
        if (!trashedShortcuts.length) {
          return {
            exitCode: 0,
            lines: [line("No trashed shortcuts to restore.", "muted")],
          };
        }
        context.restore();
        return {
          exitCode: 0,
          lines: [
            line(`Restored ${trashedShortcuts.length} shortcut(s).`, "success"),
          ],
        };
      }
      const match = trashedShortcuts.find(
        (item) =>
          item.id.toLowerCase() === target ||
          item.name.toLowerCase() === target,
      );
      if (!match) {
        return {
          exitCode: 65,
          lines: [line(`No trashed shortcut matches "${target}".`, "error")],
        };
      }
      context.restore(match.id);
      return {
        exitCode: 0,
        lines: [line(`Restored shortcut ${match.name}.`, "success")],
      };
    }

    return {
      exitCode: 2,
      lines: [line(`Usage: trash <list|restore> ...`, "error")],
    };
  }

  if (cmd === "doctor") {
    try {
      const catalog = await context.loadCatalog();
      const counts = COLLECTIONS.map(
        (name) => `${name}=${catalog.data[name].length}`,
      ).join(" ");
      return {
        exitCode: 0,
        lines: [
          line("DevClub OS Diagnostics", "accent"),
          line(
            `  catalog-api   [ok] schemaVersion=${catalog.schemaVersion}`,
            "success",
          ),
          line(`  collections   [ok] ${counts}`, "default"),
          line("  sandbox       [ok] client allowlist active", "success"),
          line(
            "  native-cli    [info] cli/bin/devclub (Bash 3.2+ / curl / jq)",
            "muted",
          ),
        ],
      };
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to reach /api/v1/catalog";
      return {
        exitCode: 69,
        lines: [
          line("DevClub OS Diagnostics", "accent"),
          line(`  catalog-api   [fail] ${message}`, "error"),
        ],
      };
    }
  }

  if (isCollection(cmd)) {
    const sub = rest[0]?.toLowerCase() ?? "list";
    const tail = rest.slice(1);
    let catalog: CatalogV1;
    try {
      catalog = await context.loadCatalog();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Catalog API unavailable";
      return { exitCode: 69, lines: [line(`Error: ${message}`, "error")] };
    }

    const records = catalog.data[cmd];

    if (sub === "list") {
      const flags = parseCollectionListFlags(tail);
      if (!flags.ok) {
        return {
          exitCode: 2,
          lines: [line(`devclub: ${flags.error}`, "error")],
        };
      }
      const filtered = records.filter((item) => {
        if (
          flags.category &&
          (item.category ?? "").toLowerCase() !== flags.category
        ) {
          return false;
        }
        if (flags.query) {
          const hay = [
            item.id,
            item.title,
            item.summary,
            item.category ?? "",
            ...(item.tags ?? []),
          ]
            .join(" ")
            .toLowerCase();
          return hay.includes(flags.query);
        }
        return true;
      });
      if (flags.json) {
        return {
          exitCode: 0,
          lines: JSON.stringify(filtered, null, 2)
            .split("\n")
            .map((row) => line(row)),
        };
      }
      return { exitCode: 0, lines: formatRecordTable(filtered) };
    }

    if (sub === "show") {
      let json = false;
      let id = "";
      for (const arg of tail) {
        if (arg === "--json") {
          json = true;
        } else if (arg.startsWith("-")) {
          return {
            exitCode: 2,
            lines: [line(`Unknown flag: ${arg}`, "error")],
          };
        } else if (!id) {
          id = arg;
        } else {
          return {
            exitCode: 2,
            lines: [line(`Unexpected argument: ${arg}`, "error")],
          };
        }
      }
      if (!id) {
        return {
          exitCode: 2,
          lines: [line(`Usage: ${cmd} show <id> [--json]`, "error")],
        };
      }
      const needle = id.toLowerCase();
      const found = records.find((item) => item.id.toLowerCase() === needle);
      if (!found) {
        return {
          exitCode: 65,
          lines: [line(`No ${cmd} record found for id "${id}".`, "error")],
        };
      }
      if (json) {
        return {
          exitCode: 0,
          lines: JSON.stringify(found, null, 2)
            .split("\n")
            .map((row) => line(row)),
        };
      }
      return { exitCode: 0, lines: formatRecordDetail(found) };
    }

    return {
      exitCode: 2,
      lines: [line(`Usage: ${cmd} <list|show> ... (try "help")`, "error")],
    };
  }

  if (cmd === "sudo" || cmd === "su") {
    return {
      exitCode: 77,
      lines: [line("devclub is not in the sudoers file. Nice try.", "error")],
    };
  }

  if (cmd === "rm" || cmd === "bash" || cmd === "sh" || cmd === "zsh") {
    return {
      exitCode: 69,
      lines: [
        line(
          `${cmd}: disabled in browser sandbox. Run 'help' for DevClub commands or use cli/bin/devclub locally.`,
          "error",
        ),
      ],
    };
  }

  return {
    exitCode: 127,
    lines: [
      line(
        `zsh: command not found: ${head}. Type 'help' to list available commands.`,
        "error",
      ),
    ],
  };
}

export function completeTerminalInput(input: string): {
  value: string;
  suggestions: string[];
} {
  const trailingSpace = /\s$/.test(input);
  const parts = input.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) {
    return { value: input, suggestions: [...TOP_COMMANDS] };
  }

  if (parts.length === 1 && !trailingSpace) {
    const prefix = parts[0].toLowerCase();
    const matches = TOP_COMMANDS.filter((c) => c.startsWith(prefix));
    if (matches.length === 1) {
      return { value: `${matches[0]} `, suggestions: [] };
    }
    return { value: input, suggestions: matches };
  }

  const head = parts[0].toLowerCase();
  const current = trailingSpace ? "" : parts[parts.length - 1].toLowerCase();

  let pool: string[] = [];
  if (head === "open" || (head === "web" && parts[1] === "open")) {
    pool = Object.keys(PANEL_ALIASES);
  } else if (head === "trash") {
    pool =
      parts.length <= 2 && !trailingSpace ? ["list", "restore"] : ["--all"];
  } else if (isCollection(head)) {
    pool =
      (parts.length === 1 && trailingSpace) ||
      (parts.length === 2 && !trailingSpace)
        ? ["list", "show"]
        : ["--query", "--category", "--json"];
  }

  const matches = pool.filter((item) => item.startsWith(current));
  if (matches.length === 1) {
    const nextParts = trailingSpace
      ? [...parts, matches[0]]
      : [...parts.slice(0, -1), matches[0]];
    return { value: `${nextParts.join(" ")} `, suggestions: [] };
  }
  return { value: input, suggestions: matches };
}
