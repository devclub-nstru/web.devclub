set -eu
cd "$(dirname "$0")/.."
umask 077
base="$PWD/.local"
data="$base/postgres"
mkdir -p "$base"
case "${1:-start}" in
  stop) pg_ctl -D "$data" stop; exit ;;
  start) ;;
  *) echo "Use start or stop" >&2; exit 2 ;;
esac
if [ ! -f "$data/PG_VERSION" ]; then
  initdb -D "$data" --encoding=UTF8 --locale=C --auth-local=trust --auth-host=reject >/dev/null
fi
if ! pg_ctl -D "$data" status >/dev/null; then
  pg_ctl -D "$data" -l "$base/postgres.log" -o "-c listen_addresses='' -k '$base'" -w start
fi
export PGHOST="$base" PGPORT=5432 PGUSER="$(id -un)"
if ! psql -XAt -d postgres -c "select 1 from pg_database where datname='devclub'" | grep -q 1; then
  createdb devclub
fi
psql -X -v ON_ERROR_STOP=1 -d devclub -f db/schema.sql
