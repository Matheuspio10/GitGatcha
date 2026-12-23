#!/usr/bin/env bash
# Tells the owner how the backup went: one open issue while it is broken (GitHub
# e-mails whoever it is assigned to), closed when it works again, plus the webhook.
# Needs RESULT, RUN_URL, OWNER, GH_TOKEN and GH_REPO; ALERT_WEBHOOK_URL is optional.
set -euo pipefail
open=$(gh issue list --label backup --state open --limit 1 --json number --jq '.[0].number // empty')
if [ "$RESULT" = success ]; then
  if [ -n "$open" ]; then gh issue close "$open" --comment "O backup voltou a funcionar: $RUN_URL"; fi
  exit 0
fi

text="O backup do banco de $(date -u +%d/%m/%Y) não terminou bem. O que aconteceu: $RUN_URL. O que fazer: docs/backup.md"
if [ -n "${ALERT_WEBHOOK_URL:-}" ]; then
  jq -n --arg content "$text" '{content: $content}' \
    | curl -fsS --retry 3 -o /dev/null -H 'Content-Type: application/json' --data-binary @- "$ALERT_WEBHOOK_URL" 2> /dev/null \
    || echo "::warning::The webhook did not take the message"
fi
if [ -n "$open" ]; then
  gh issue comment "$open" --body "$text"
else
  gh label create backup --color B60205 --description "Backup diário do banco" --force
  gh issue create --title "O backup do banco falhou" --label backup --assignee "$OWNER" --body "$text"
fi
