#!/usr/bin/env bash
# Dumps DATABASE_URL into an encrypted file (first argument) and leaves the plain
# text in PLAIN, which must be in memory (/dev/shm), for backup-check.sh.
# The logs of this repository are public: nothing here may print a row.
set -euo pipefail
umask 077
docker run --rm --network host -e DATABASE_URL postgres:18-alpine \
  sh -c 'pg_dump --no-owner --no-privileges "$DATABASE_URL"' \
  | tee "$PLAIN" \
  | gzip -9 \
  | age --encrypt --recipient "$BACKUP_AGE_RECIPIENT" > "$1"
test -s "$1"
ls -lh "$1"
