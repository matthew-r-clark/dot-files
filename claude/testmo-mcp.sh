#!/usr/bin/env bash
set -euo pipefail

config="$HOME/.claude.json"
[ ! -f "$config" ] && echo '{}' > "$config"

managed_server=$(jq -n \
  '{testmo: {
     type: "http",
     url: "https://testmo.sembi.com/mcp"
   }}')

tmp=$(mktemp)
jq --argjson srv "$managed_server" \
  '.mcpServers = ((.mcpServers // {}) + $srv)' \
  "$config" > "$tmp" && mv "$tmp" "$config"

echo "✓ testmo MCP configured in ~/.claude.json"
