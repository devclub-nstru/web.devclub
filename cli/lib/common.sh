EX_OK=0
EX_USAGE=2
EX_DEPENDENCY=4
EX_DATAERR=65
EX_NOINPUT=66
EX_UNAVAILABLE=69
EX_IOERR=74
EX_TEMPFAIL=75

DEVCLUB_VERSION="1.0.0"
DEVCLUB_DEFAULT_BASE_URL="http://127.0.0.1:3000"
DEVCLUB_MAX_BYTES=2097152

DEVCLUB_TMP_FILES=""

devclub_register_tmp() {
  if [ -n "${DEVCLUB_TMP_FILES}" ]; then
    DEVCLUB_TMP_FILES="${DEVCLUB_TMP_FILES}:$1"
  else
    DEVCLUB_TMP_FILES="$1"
  fi
}

devclub_cleanup() {
  local old_ifs="${IFS}"
  local path
  IFS=":"
  for path in ${DEVCLUB_TMP_FILES}; do
    if [ -n "${path}" ] && [ -e "${path}" ]; then
      rm -rf "${path}"
    fi
  done
  IFS="${old_ifs}"
}

devclub_on_int() {
  devclub_cleanup
  exit 130
}

devclub_on_term() {
  devclub_cleanup
  exit 143
}

trap devclub_cleanup EXIT
trap devclub_on_int INT
trap devclub_on_term TERM

devclub_color_enabled() {
  if [ "${DEVCLUB_NO_COLOR:-0}" = "1" ] || [ -n "${NO_COLOR:-}" ]; then
    return 1
  fi
  if [ -t 2 ] || [ -t 1 ]; then
    return 0
  fi
  return 1
}

devclub_err() {
  if devclub_color_enabled && [ -t 2 ]; then
    printf '\033[31merror:\033[0m %s\n' "$*" >&2
  else
    printf 'error: %s\n' "$*" >&2
  fi
}

devclub_info() {
  if [ "${DEVCLUB_VERBOSE:-0}" = "1" ]; then
    printf 'info: %s\n' "$*" >&2
  fi
}

devclub_require_cmd() {
  local cmd="$1"
  if ! command -v "${cmd}" >/dev/null 2>&1; then
    devclub_err "Required command '${cmd}' was not found in PATH."
    return "${EX_DEPENDENCY}"
  fi
  return "${EX_OK}"
}

devclub_is_positive_int() {
  case "$1" in
    ""|*[!0-9]*) return 1 ;;
    *) [ "$1" -gt 0 ] 2>/dev/null ;;
  esac
}

devclub_validate_url() {
  local url="$1"
  case "${url}" in
    ""|*[[:space:]]*)
      devclub_err "Base URL cannot be empty or contain whitespace."
      return "${EX_DATAERR}"
      ;;
  esac
  case "${url}" in
    https://*)
      return "${EX_OK}"
      ;;
    http://127.0.0.1|http://127.0.0.1:*|http://127.0.0.1/*|\
    http://localhost|http://localhost:*|http://localhost/*|\
    http://"[::1]"|http://"[::1]":*|http://"[::1]"/*)
      return "${EX_OK}"
      ;;
    http://*)
      devclub_err "Insecure non-loopback HTTP URL rejected (${url}). Use HTTPS or localhost/127.0.0.1."
      return "${EX_DATAERR}"
      ;;
    *)
      devclub_err "Unsupported URL scheme (${url}). Expected https:// or loopback http://."
      return "${EX_DATAERR}"
      ;;
  esac
}

devclub_is_collection() {
  case "$1" in
    projects|members|events|resources|newsletter|faq) return 0 ;;
    *) return 1 ;;
  esac
}

devclub_panel_slug() {
  case "$1" in
    admin) printf "admin" ;;
    about) printf 'about' ;;
    projects) printf 'projects' ;;
    events) printf 'events' ;;
    resources) printf 'resources' ;;
    terminal) printf 'terminal' ;;
    community) printf 'community' ;;
    newsletter) printf 'newsletter' ;;
    cloud) printf 'cloud' ;;
    faq|help) printf 'faq' ;;
    trash) printf 'trash' ;;
    *) return 1 ;;
  esac
}
