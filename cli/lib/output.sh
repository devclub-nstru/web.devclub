devclub_print_list() {
  local catalog_file="$1"
  local collection="$2"
  local query="$3"
  local category="$4"
  local as_json="$5"

  local filtered
  filtered="$(
    jq -c \
      --arg col "${collection}" \
      --arg q "${query}" \
      --arg cat "${category}" '
      ($q | ascii_downcase) as $ql |
      ($cat | ascii_downcase) as $cl |
      (.data[$col] // [])
      | map(
          select(
            ($cl == "" or ((.category // "") | ascii_downcase) == $cl)
            and
            ($ql == "" or (
              ((.id // "") | ascii_downcase | contains($ql)) or
              ((.title // "") | ascii_downcase | contains($ql)) or
              ((.summary // "") | ascii_downcase | contains($ql)) or
              ((.category // "") | ascii_downcase | contains($ql)) or
              (((.tags // []) | join(" ")) | ascii_downcase | contains($ql))
            ))
          )
        )
    ' "${catalog_file}"
  )" || return "${EX_DATAERR}"

  if [ "${as_json}" = "1" ]; then
    printf '%s\n' "${filtered}" | jq .
    return "${EX_OK}"
  fi

  local count
  count="$(printf '%s\n' "${filtered}" | jq 'length')"
  if [ "${count}" = "0" ]; then
    printf 'No matching %s records found.\n' "${collection}"
    return "${EX_OK}"
  fi

  if [ -t 1 ] && devclub_color_enabled; then
    printf '\033[33m%-28s  %-16s  %s\033[0m\n' "ID" "CATEGORY" "TITLE"
  else
    printf '%-28s  %-16s  %s\n' "ID" "CATEGORY" "TITLE"
  fi
  printf '%-28s  %-16s  %s\n' "----------------------------" "----------------" "-----"

  printf '%s\n' "${filtered}" | jq -r '
    def sanitize:
      tostring | [explode[] | if . < 32 or . == 127 then 32 else . end] | implode;
    .[] | [
      ((.id // "") | sanitize),
      ((.category // "-") | sanitize),
      ((.title // "") | sanitize)
    ] | @tsv
  ' | while IFS="$(printf '\t')" read -r id cat title; do
    printf '%-28.28s  %-16.16s  %s\n' "${id}" "${cat}" "${title}"
  done

  return "${EX_OK}"
}

devclub_print_show() {
  local catalog_file="$1"
  local collection="$2"
  local record_id="$3"
  local as_json="$4"

  local match
  match="$(
    jq -c \
      --arg col "${collection}" \
      --arg id "${record_id}" '
      ($id | ascii_downcase) as $needle |
      ((.data[$col] // []) | map(select((.id // "" | ascii_downcase) == $needle)) | .[0]) // empty
    ' "${catalog_file}"
  )" || return "${EX_DATAERR}"

  if [ -z "${match}" ]; then
    devclub_err "No ${collection} record found for id '${record_id}'."
    return "${EX_DATAERR}"
  fi

  if [ "${as_json}" = "1" ]; then
    printf '%s\n' "${match}" | jq .
    return "${EX_OK}"
  fi

  printf '%s\n' "${match}" | jq -r '
    def sanitize:
      tostring | [explode[] | if . < 32 or . == 127 then 32 else . end] | implode;
    [
      ("Title:    " + (.title // "" | sanitize)),
      ("ID:       " + (.id // "" | sanitize)),
      (if .category then "Category: " + (.category | sanitize) else empty end),
      (if .start then "Start:    " + (.start | sanitize) else empty end),
      (if .end then "End:      " + (.end | sanitize) else empty end),
      (if (.tags | length) > 0 then "Tags:     " + ((.tags | map(sanitize)) | join(", ")) else empty end),
      (if .url then "URL:      " + (.url | sanitize) else empty end),
      "",
      (.summary // "" | sanitize)
    ] | .[]
  '

  return "${EX_OK}"
}
