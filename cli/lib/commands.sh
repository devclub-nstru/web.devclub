devclub_print_help() {
  cat <<'EOF'
devclub — DevClub OS CLI (Bash)

USAGE
  devclub [global-flags] <command> [subcommand] [options]

COLLECTIONS
  projects | members | events | resources | newsletter | faq
    devclub <collection> list [--query <term>] [--category <name>] [--json]
    devclub <collection> show <id> [--json]

DESKTOP & WEB
  devclub admin               Open DevClub Studio with Signet
  devclub web open <panel>    Open panel deep link (about, projects, events, resources, terminal, community, newsletter, cloud, faq, trash)

REPOSITORY
  devclub repo status         Show git status in workspace
  devclub repo setup          Install npm dependencies (npm ci)
  devclub repo dev            Start Next.js dev server
  devclub repo check          Run format:check, lint, and typecheck
  devclub repo build          Build production Next.js app
  devclub repo test           Run Playwright test suite

SYSTEM
  devclub doctor              Check bash, curl, jq, and /api/v1/catalog health
  devclub completion bash     Print Bash completion script
  devclub version             Print CLI version
  devclub help                Show this message

GLOBAL FLAGS
  --base-url <url>            Override API/web origin (HTTPS or loopback HTTP)
  --timeout <seconds>         HTTP timeout in seconds (default: 10)
  --json                      Emit JSON where supported
  --no-color                  Disable ANSI colors
  --verbose                   Print diagnostic logs to stderr
EOF
}

devclub_cmd_doctor() {
  local as_json="$1"
  shift
  local arg
  for arg in "$@"; do
    case "${arg}" in
      --json) as_json="1" ;;
      help|--help|-h)
        printf 'Usage: devclub doctor [--json]\n'
        return "${EX_OK}"
        ;;
      *)
        devclub_err "Unknown option '${arg}' for doctor."
        return "${EX_USAGE}"
        ;;
    esac
  done
  local curl_ok="false"
  local jq_ok="false"
  local api_ok="false"
  local schema_ok="false"
  local counts="{}"
  local tmp_file

  if command -v curl >/dev/null 2>&1; then
    curl_ok="true"
  fi
  if command -v jq >/dev/null 2>&1; then
    jq_ok="true"
  fi

  if [ "${curl_ok}" = "true" ] && [ "${jq_ok}" = "true" ]; then
    tmp_file="$(mktemp)" || return "${EX_IOERR}"
    devclub_register_tmp "${tmp_file}"
    if devclub_fetch_catalog "${tmp_file}"; then
      api_ok="true"
      schema_ok="true"
      counts="$(
        jq -c '{
          projects: (.data.projects | length),
          members: (.data.members | length),
          events: (.data.events | length),
          resources: (.data.resources | length),
          newsletter: (.data.newsletter | length),
          faq: (.data.faq | length)
        }' "${tmp_file}"
      )"
    fi
  fi

  if [ "${as_json}" = "1" ]; then
    jq -n \
      --arg bash "${BASH_VERSION:-unknown}" \
      --argjson curl "${curl_ok}" \
      --argjson jq "${jq_ok}" \
      --argjson api "${api_ok}" \
      --argjson schema "${schema_ok}" \
      --argjson counts "${counts}" \
      '{
        bashVersion: $bash,
        dependencies: { curl: $curl, jq: $jq },
        catalogApi: { reachable: $api, schemaValid: $schema, counts: $counts }
      }'
  else
    printf 'DevClub CLI Doctor\n'
    printf '  bash:        %s\n' "${BASH_VERSION:-unknown}"
    printf '  curl:        %s\n' "${curl_ok}"
    printf '  jq:          %s\n' "${jq_ok}"
    printf '  catalog-api: %s\n' "${api_ok}"
    printf '  schema-v1:   %s\n' "${schema_ok}"
    if [ "${api_ok}" = "true" ]; then
      printf '  counts:      %s\n' "${counts}"
    fi
  fi

  if [ "${curl_ok}" != "true" ] || [ "${jq_ok}" != "true" ]; then
    return "${EX_DEPENDENCY}"
  fi
  if [ "${api_ok}" != "true" ]; then
    return "${EX_UNAVAILABLE}"
  fi
  return "${EX_OK}"
}

devclub_cmd_collection() {
  local collection="$1"
  local default_json="$2"
  shift 2

  if [ $# -eq 0 ]; then
    devclub_err "Missing subcommand for ${collection}. Use 'list' or 'show'."
    return "${EX_USAGE}"
  fi

  local sub="$1"
  shift

  case "${sub}" in
    help|--help|-h)
      printf 'Usage:\n  devclub %s list [--query <term>] [--category <name>] [--json]\n  devclub %s show <id> [--json]\n' "${collection}" "${collection}"
      return "${EX_OK}"
      ;;
  esac

  local as_json="${default_json}"
  local query=""
  local category=""
  local target_id=""

  while [ $# -gt 0 ]; do
    case "$1" in
      --json)
        as_json="1"
        shift
        ;;
      --query|-q)
        if [ $# -lt 2 ]; then
          devclub_err "Option $1 requires an argument."
          return "${EX_USAGE}"
        fi
        query="$2"
        shift 2
        ;;
      --query=*)
        query="${1#--query=}"
        shift
        ;;
      --category|-c)
        if [ $# -lt 2 ]; then
          devclub_err "Option $1 requires an argument."
          return "${EX_USAGE}"
        fi
        category="$2"
        shift 2
        ;;
      --category=*)
        category="${1#--category=}"
        shift
        ;;
      -*)
        devclub_err "Unknown option '$1' for ${collection} ${sub}."
        return "${EX_USAGE}"
        ;;
      *)
        if [ -z "${target_id}" ]; then
          target_id="$1"
          shift
        else
          devclub_err "Unexpected extra argument '$1'."
          return "${EX_USAGE}"
        fi
        ;;
    esac
  done

  local tmp_file
  tmp_file="$(mktemp)" || return "${EX_IOERR}"
  devclub_register_tmp "${tmp_file}"

  devclub_fetch_catalog "${tmp_file}" || return $?

  case "${sub}" in
    list)
      if [ -n "${target_id}" ]; then
        devclub_err "Unexpected argument '${target_id}' for ${collection} list."
        return "${EX_USAGE}"
      fi
      devclub_print_list "${tmp_file}" "${collection}" "${query}" "${category}" "${as_json}"
      return $?
      ;;
    show)
      if [ -z "${target_id}" ]; then
        devclub_err "Missing record id. Usage: devclub ${collection} show <id>"
        return "${EX_USAGE}"
      fi
      devclub_print_show "${tmp_file}" "${collection}" "${target_id}" "${as_json}"
      return $?
      ;;
    *)
      devclub_err "Unknown subcommand '${sub}' for ${collection}."
      return "${EX_USAGE}"
      ;;
  esac
}

devclub_cmd_web() {
  local sub="${1:-}"
  if [ "${sub}" != "open" ]; then
    devclub_err "Usage: devclub web open <panel>"
    return "${EX_USAGE}"
  fi
  shift

  local panel="${1:-}"
  if [ -z "${panel}" ]; then
    devclub_err "Usage: devclub web open <panel>"
    return "${EX_USAGE}"
  fi

  local lower
  lower="$(printf '%s' "${panel}" | tr '[:upper:]' '[:lower:]')"
  local slug
  if ! slug="$(devclub_panel_slug "${lower}")"; then
    devclub_err "Unknown panel '${panel}'."
    return "${EX_USAGE}"
  fi

  local base="${DEVCLUB_BASE_URL:-${DEVCLUB_DEFAULT_BASE_URL}}"
  base="${base%/}"
  devclub_validate_url "${base}" || return $?

  local target="${base}/#panel/${slug}"
  if [ "${slug}" = "admin" ]; then
    if [ "${base}" = "${DEVCLUB_DEFAULT_BASE_URL}" ]; then base="http://localhost:3000"; fi
    target="${base}/admin"
  fi
  if [ "${DEVCLUB_DRY_RUN:-0}" = "1" ]; then
    printf '%s\n' "${target}"
    return "${EX_OK}"
  fi

  if command -v open >/dev/null 2>&1; then
    open "${target}"
  elif command -v xdg-open >/dev/null 2>&1; then
    xdg-open "${target}"
  else
    printf '%s\n' "${target}"
  fi
  return "${EX_OK}"
}

devclub_cmd_repo() {
  local root_dir="$1"
  local sub="${2:-}"

  if [ -z "${sub}" ]; then
    devclub_err "Usage: devclub repo <status|setup|dev|check|build|test>"
    return "${EX_USAGE}"
  fi

  if [ ! -f "${root_dir}/package.json" ]; then
    devclub_err "Workspace package.json not found at ${root_dir}."
    return "${EX_NOINPUT}"
  fi

  case "${sub}" in
    status)
      devclub_require_cmd git || return $?
      (cd "${root_dir}" && git status -sb)
      return $?
      ;;
    setup)
      devclub_require_cmd npm || return $?
      (cd "${root_dir}" && npm ci)
      return $?
      ;;
    dev)
      devclub_require_cmd npm || return $?
      (cd "${root_dir}" && npm run dev)
      return $?
      ;;
    check)
      devclub_require_cmd npm || return $?
      (cd "${root_dir}" && npm run format:check && npm run lint && npm run typecheck)
      return $?
      ;;
    build)
      devclub_require_cmd npm || return $?
      (cd "${root_dir}" && npm run build)
      return $?
      ;;
    test)
      devclub_require_cmd npm || return $?
      (cd "${root_dir}" && npm test)
      return $?
      ;;
    *)
      devclub_err "Unknown repo subcommand '${sub}'."
      return "${EX_USAGE}"
      ;;
  esac
}

devclub_cmd_completion() {
  local cli_root="$1"
  local shell_name="${2:-}"
  if [ "${shell_name}" != "bash" ]; then
    devclub_err "Usage: devclub completion bash"
    return "${EX_USAGE}"
  fi
  local comp_file="${cli_root}/completions/devclub.bash"
  if [ ! -r "${comp_file}" ]; then
    devclub_err "Completion file not found: ${comp_file}"
    return "${EX_NOINPUT}"
  fi
  cat "${comp_file}"
  return "${EX_OK}"
}
