#!/usr/bin/env bash
set -euo pipefail
MODEL="${1:-bytedance/seedance-2.5}"
curl -sS https://useflowapi.com/v1/quotes \
  -H "Authorization: Bearer ${FLOWAPI_KEY:?Set FLOWAPI_KEY}" \
  -H "Content-Type: application/json" \
  -d "{\"model\":\"${MODEL}\",\"input\":{\"type\":\"text\",\"prompt\":\"Test quote\"},\"parameters\":{\"duration\":5}}"
echo
