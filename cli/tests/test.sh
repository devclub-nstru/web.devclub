#!/usr/bin/env bash
set -u
set -o pipefail

TEST_DIR="$(cd "$(dirname "$0")" && pwd)"
CLI_BIN="${TEST_DIR}/../bin/devclub"
FIXTURE="${TEST_DIR}/../fixtures/catalog.v1.json"

TMP_WORK="$(mktemp -d)"
MOCK_PID=""
cleanup() {
  if [ -n "${MOCK_PID}" ]; then
    kill "${MOCK_PID}" >/dev/null 2>&1 || true
    wait "${MOCK_PID}" >/dev/null 2>&1 || true
  fi
  rm -rf "${TMP_WORK}"
}
trap cleanup EXIT

PASS=0
FAIL=0

assert_eq() {
  local label="$1"
  local expected="$2"
  local actual="$3"
  if [ "${expected}" = "${actual}" ]; then
    PASS=$((PASS + 1))
  else
    printf 'FAIL [%s]: expected=%s actual=%s\n' "${label}" "${expected}" "${actual}" >&2
    FAIL=$((FAIL + 1))
  fi
}

assert_contains() {
  local label="$1"
  local needle="$2"
  local haystack="$3"
  case "${haystack}" in
    *"${needle}"*) PASS=$((PASS + 1)) ;;
    *)
      printf 'FAIL [%s]: missing "%s"\n' "${label}" "${needle}" >&2
      FAIL=$((FAIL + 1))
      ;;
  esac
}

out="$("${CLI_BIN}" version)"
rc=$?
assert_eq "version exit" "0" "${rc}"
assert_contains "version text" "devclub 1.0.0" "${out}"

out="$(DEVCLUB_FIXTURE_FILE="${FIXTURE}" "${CLI_BIN}" doctor --json)"
rc=$?
assert_eq "doctor exit" "0" "${rc}"
assert_contains "doctor schemaValid" '"schemaValid": true' "${out}"

for col in projects members events resources newsletter faq; do
  out="$(DEVCLUB_FIXTURE_FILE="${FIXTURE}" "${CLI_BIN}" "${col}" list)"
  rc=$?
  assert_eq "${col} list exit" "0" "${rc}"
done

out="$(DEVCLUB_FIXTURE_FILE="${FIXTURE}" "${CLI_BIN}" projects list --query tekron --json)"
rc=$?
assert_eq "projects query exit" "0" "${rc}"
assert_contains "projects query hit" "tekron-2.0-APK" "${out}"

out="$(DEVCLUB_FIXTURE_FILE="${FIXTURE}" "${CLI_BIN}" projects show nst-sdc/Open-Source-Tracker-NST)"
rc=$?
assert_eq "projects show exit" "0" "${rc}"
assert_contains "projects show title" "Open Source Tracker" "${out}"

out="$(DEVCLUB_FIXTURE_FILE="${FIXTURE}" "${CLI_BIN}" projects show missing-id 2>&1)"
rc=$?
assert_eq "missing record exit" "65" "${rc}"

out="$(DEVCLUB_FIXTURE_FILE="${FIXTURE}" "${CLI_BIN}" unknown-cmd 2>&1)"
rc=$?
assert_eq "unknown cmd exit" "2" "${rc}"

out="$(env -u DEVCLUB_FIXTURE_FILE "${CLI_BIN}" --base-url "http://example.com" projects list 2>&1)"
rc=$?
assert_eq "reject insecure http exit" "65" "${rc}"

out="$(DEVCLUB_DRY_RUN=1 "${CLI_BIN}" --base-url "http://127.0.0.1:3000" web open terminal)"
rc=$?
assert_eq "web open dry-run exit" "0" "${rc}"
assert_eq "web open url" "http://127.0.0.1:3000/#panel/terminal" "${out}"

out="$("${CLI_BIN}" completion bash)"
rc=$?
assert_eq "completion exit" "0" "${rc}"
assert_contains "completion fn" "_devclub_complete" "${out}"

ln -s "${CLI_BIN}" "${TMP_WORK}/devclub-link"
out="$("${TMP_WORK}/devclub-link" version)"
rc=$?
assert_eq "symlink resolution exit" "0" "${rc}"

cat >"${TMP_WORK}/ctrl.json" <<'EOF'
{
  "schemaVersion": 1,
  "data": {
    "projects": [
      { "id": "p1", "title": "Bad\u001b[31mRed\nTitle", "summary": "ok" }
    ],
    "members": [],
    "events": [],
    "resources": [],
    "newsletter": [],
    "faq": []
  }
}
EOF
out="$(DEVCLUB_FIXTURE_FILE="${TMP_WORK}/ctrl.json" "${CLI_BIN}" projects list)"
rc=$?
assert_eq "control char sanitize exit" "0" "${rc}"
case "${out}" in
  *$'\033'*)
    printf 'FAIL [control char strip]: raw ESC leaked\n' >&2
    FAIL=$((FAIL + 1))
    ;;
  *)
    PASS=$((PASS + 1))
    ;;
esac

if command -v python3 >/dev/null 2>&1; then
  cat >"${TMP_WORK}/mock_server.py" <<'EOF'
import http.server
import json
import sys

port_file = sys.argv[1]
mode = sys.argv[2]

class Handler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        if mode == "429":
            self.send_response(429)
            self.end_headers()
            self.wfile.write(b"rate limited")
        elif mode == "503":
            self.send_response(503)
            self.end_headers()
            self.wfile.write(b"unavailable")
        else:
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            with open(mode, "rb") as fh:
                self.wfile.write(fh.read())
    def log_message(self, *args):
        pass

server = http.server.HTTPServer(("127.0.0.1", 0), Handler)
with open(port_file, "w") as fh:
    fh.write(str(server.server_address[1]))
server.serve_forever()
EOF

  for pair in "429:75" "503:69"; do
    code="${pair%%:*}"
    expected_rc="${pair##*:}"
    port_file="${TMP_WORK}/port_${code}"
    if python3 "${TMP_WORK}/mock_server.py" "${port_file}" "${code}" 2>/dev/null & then
      MOCK_PID=$!
      tries=0
      while [ ! -s "${port_file}" ] && [ "${tries}" -lt 25 ]; do
        tries=$((tries + 1))
        python3 -c 'import time; time.sleep(0.05)'
      done
      if [ -s "${port_file}" ]; then
        port="$(cat "${port_file}")"
        "${CLI_BIN}" --base-url "http://127.0.0.1:${port}" projects list >/dev/null 2>&1
        rc=$?
        assert_eq "http ${code} exit" "${expected_rc}" "${rc}"
      fi
      kill "${MOCK_PID}" >/dev/null 2>&1 || true
      wait "${MOCK_PID}" >/dev/null 2>&1 || true
      MOCK_PID=""
    fi
  done
fi

printf 'Passed: %d, Failed: %d\n' "${PASS}" "${FAIL}"
[ "${FAIL}" -eq 0 ]
