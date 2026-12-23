#!/usr/bin/env bash
# Loads the dump in PLAIN into an empty, offline Postgres kept in memory, and
# checks that players, cards and the BITS history came back.
# Postgres quotes the row in its errors and these logs are public: say only that it failed.
set -euo pipefail
name=backup-check
trap 'docker rm -f "$name" > /dev/null 2>&1 || true' EXIT
docker run -d --name "$name" --network none --tmpfs /var/lib/postgresql -e POSTGRES_HOST_AUTH_METHOD=trust postgres:18-alpine > /dev/null
# Over TCP: the image's first, temporary server only listens on the socket
for _ in $(seq 60); do docker exec "$name" pg_isready -q -h 127.0.0.1 -U postgres && break; sleep 1; done

if ! docker exec -i "$name" psql -q -v ON_ERROR_STOP=1 -h 127.0.0.1 -U postgres < "$PLAIN" > /dev/null 2>&1; then
  echo "::error::The backup does not load into an empty database. Run scripts/restore-test.mjs to see why (docs/backup.md)"
  exit 1
fi
full=$(docker exec "$name" psql -h 127.0.0.1 -U postgres -tA -c \
  'SELECT EXISTS (SELECT 1 FROM "User") AND EXISTS (SELECT 1 FROM "UserCard") AND EXISTS (SELECT 1 FROM "BitsTransaction")' 2> /dev/null || true)
if [ "$full" != t ]; then
  echo "::error::The backup loads, but players, cards or the BITS history came back empty"
  exit 1
fi
echo "The backup loads, with players, cards and the BITS history"
