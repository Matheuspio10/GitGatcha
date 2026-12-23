#!/usr/bin/env bash
# Every way the backup can go, on a made-up database (backup-test.yml).
set -uo pipefail
here=$(cd "$(dirname "$0")" && pwd)
work=$(mktemp -d)
failed=0
ok() { echo "ok    $1"; }
bad() { echo "::error::$1"; sed 's/^/      /' "$work/out" | tail -20; failed=1; }
# expect <0|fail> <name> <command...>: the output goes to $work/out
expect() {
  local want=$1 name=$2 code=0; shift 2
  "$@" > "$work/out" 2>&1 || code=$?
  if { [ "$want" = 0 ] && [ $code -eq 0 ]; } || { [ "$want" = fail ] && [ $code -ne 0 ]; }; then ok "$name"; else bad "$name (exit $code)"; fi
  # Whatever happens, these logs are public
  if grep -q 'secret-person' "$work/out"; then bad "$name: a player's data in the log"; fi
}
says() { if grep -q "$2" "$work/out"; then ok "$1"; else bad "$1: \"$2\" not in the output"; fi; }

age-keygen -o "$work/good.key" 2> /dev/null; age-keygen -o "$work/other.key" 2> /dev/null
BACKUP_AGE_RECIPIENT=$(age-keygen -y "$work/good.key"); export BACKUP_AGE_RECIPIENT
file="$work/gitgacha-2026-01-01T0000Z.sql.gz.age"
restore() { node "$here/../../scripts/restore-test.mjs" "$@"; }

echo "== Dump and check"
expect 0 'a healthy database is dumped' bash "$here/backup-dump.sh" "$file"
cp "$PLAIN" "$work/healthy.sql"
if grep -aq 'secret-person' "$file"; then bad 'the file is not encrypted'; else ok 'the file is encrypted'; fi
expect 0 'its backup loads' bash "$here/backup-check.sh"
(cat "$work/healthy.sql"; echo "SELECT 'secret-person-9@example.test'::int;") > "$PLAIN"
expect fail 'a broken dump is caught, without quoting it' bash "$here/backup-check.sh"
head -c "$(($(wc -c < "$work/healthy.sql") / 3))" "$work/healthy.sql" > "$PLAIN"
expect fail 'a dump cut in the middle is caught' bash "$here/backup-check.sh"
echo 'SELECT 1;' > "$PLAIN"
expect fail 'an empty dump is caught' bash "$here/backup-check.sh"
DATABASE_URL=postgresql://postgres:made-up@127.0.0.1:1/postgres expect fail 'a database that does not answer fails the dump' bash "$here/backup-dump.sh" "$work/none.age"

echo "== Restore with the private key"
expect 0 'the right key restores it' restore --key "$work/good.key" --file "$file"
says 'the players came back' '5 jogadores'
says 'the BITS history adds up' 'não batem com o histórico: 0'
expect fail 'another key does not open it' restore --key "$work/other.key" --file "$file"
says 'and it says why' 'a chave é a certa'
head -c 2000 "$file" > "$work/cut.sql.gz.age"
expect fail 'a cut file does not pass as good' restore --key "$work/good.key" --file "$work/cut.sql.gz.age"
if [ -n "$(docker ps -aq --filter name=gitgacha-restore-test --filter name=backup-check)" ]; then bad 'a database was left behind'; else ok 'no database is left behind'; fi

echo "== Telling the owner"
mkdir "$work/bin"
cat > "$work/bin/gh" <<'GH'
#!/usr/bin/env bash
if [ "$1 $2" = 'issue list' ]; then echo "$FAKE_OPEN"; else echo "gh $*"; fi
GH
chmod +x "$work/bin/gh"
node -e 'require("http").createServer((q,r)=>{let b="";q.on("data",d=>b+=d).on("end",()=>{require("fs").writeFileSync(process.argv[1],b);r.end()})}).listen(8099)' "$work/hook" & server=$!
sleep 1
report() { PATH="$work/bin:$PATH" RESULT=$1 FAKE_OPEN=$2 ALERT_WEBHOOK_URL=${3:-} OWNER=owner RUN_URL=https://run.test bash "$here/backup-report.sh"; }
expect 0 'first failure' report failure '' http://127.0.0.1:8099/
says 'opens an issue for the owner' 'issue create .*--assignee owner'
if [ "$(jq -r .content "$work/hook" 2> /dev/null | grep -c 'https://run.test')" = 1 ]; then ok 'and calls the webhook'; else bad 'the webhook got nothing'; fi
expect 0 'second failure, webhook down' report cancelled 7 http://127.0.0.1:1/
says 'comments on the open issue' 'issue comment 7'
expect 0 'back to normal' report success 7
says 'closes it' 'issue close 7'
expect 0 'an ordinary day' report success ''
if [ -s "$work/out" ]; then bad 'an ordinary day should be silent'; else ok 'says nothing'; fi
kill $server

rm -rf "${work:?}"; rm -f "${PLAIN:?}"
exit $failed
