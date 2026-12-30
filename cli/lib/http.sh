devclub_fetch_catalog() {
  local out_file="$1"

  if [ -n "${DEVCLUB_FIXTURE_FILE:-}" ]; then
    if [ ! -r "${DEVCLUB_FIXTURE_FILE}" ]; then
      devclub_err "Fixture file not found or unreadable: ${DEVCLUB_FIXTURE_FILE}"
      return "${EX_NOINPUT}"
    fi
    devclub_info "Reading catalog fixture from ${DEVCLUB_FIXTURE_FILE}"
    if ! cp "${DEVCLUB_FIXTURE_FILE}" "${out_file}"; then
      devclub_err "Failed to read fixture file into temporary buffer."
      return "${EX_IOERR}"
    fi
    devclub_validate_catalog "${out_file}"
    return $?
  fi

  devclub_require_cmd curl || return $?
  devclub_require_cmd jq || return $?

  local base="${DEVCLUB_BASE_URL:-${DEVCLUB_DEFAULT_BASE_URL}}"
  base="${base%/}"
  devclub_validate_url "${base}" || return $?

  local timeout="${DEVCLUB_TIMEOUT:-10}"
  if ! devclub_is_positive_int "${timeout}"; then
    devclub_err "Invalid timeout seconds: ${timeout}"
    return "${EX_USAGE}"
  fi

  local endpoint="${base}/api/v1/catalog"
  devclub_info "Fetching ${endpoint} (timeout=${timeout}s)"

  local http_code
  local curl_status=0
  http_code="$(
    curl -sS \
      --connect-timeout 5 \
      --max-time "${timeout}" \
      --max-filesize "${DEVCLUB_MAX_BYTES}" \
      -H "Accept: application/json" \
      -o "${out_file}" \
      -w "%{http_code}" \
      "${endpoint}"
  )" || curl_status=$?

  if [ "${curl_status}" -ne 0 ]; then
    case "${curl_status}" in
      28)
        devclub_err "Request to ${endpoint} timed out after ${timeout}s."
        return "${EX_TEMPFAIL}"
        ;;
      63)
        devclub_err "Catalog response exceeded 2 MiB limit."
        return "${EX_DATAERR}"
        ;;
      *)
        devclub_err "Failed to reach ${endpoint} (curl exit ${curl_status})."
        return "${EX_UNAVAILABLE}"
        ;;
    esac
  fi

  case "${http_code}" in
    200)
      ;;
    429)
      devclub_err "Rate limited by ${endpoint} (HTTP 429)."
      return "${EX_TEMPFAIL}"
      ;;
    5??)
      devclub_err "Catalog service unavailable at ${endpoint} (HTTP ${http_code})."
      return "${EX_UNAVAILABLE}"
      ;;
    404)
      devclub_err "Catalog endpoint not found at ${endpoint} (HTTP 404)."
      return "${EX_DATAERR}"
      ;;
    *)
      devclub_err "Unexpected HTTP status ${http_code} from ${endpoint}."
      return "${EX_UNAVAILABLE}"
      ;;
  esac

  devclub_validate_catalog "${out_file}"
  return $?
}

devclub_validate_catalog() {
  local file="$1"
  devclub_require_cmd jq || return $?

  local size
  size="$(wc -c < "${file}" | tr -d '[:space:]')"
  if [ "${size:-0}" -gt "${DEVCLUB_MAX_BYTES}" ]; then
    devclub_err "Catalog payload exceeds ${DEVCLUB_MAX_BYTES} bytes."
    return "${EX_DATAERR}"
  fi

  if ! jq -e '
    type == "object" and
    .schemaVersion == 1 and
    (.data | type == "object") and
    (.data.projects | type == "array") and
    (.data.members | type == "array") and
    (.data.events | type == "array") and
    (.data.resources | type == "array") and
    (.data.newsletter | type == "array") and
    (.data.faq | type == "array")
  ' "${file}" >/dev/null 2>&1; then
    devclub_err "Catalog response failed schemaVersion 1 validation."
    return "${EX_DATAERR}"
  fi

  return "${EX_OK}"
}
