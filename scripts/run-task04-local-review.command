#!/bin/zsh
set -eu
RADIOLARIA_SITE_ROOT="$(cd -- "$(dirname -- "$0")/.." && pwd -P)"
cd -- "$RADIOLARIA_SITE_ROOT"
if ! command -v node >/dev/null 2>&1 || ! command -v npm >/dev/null 2>&1; then
  print -u2 -- "Installed Node (>=22.12.0) and npm (>=9.6.5) are required. Nothing was installed or changed."
  exit 1
fi
exec node "$RADIOLARIA_SITE_ROOT/scripts/run-task04-local-review.mjs" "$@"
