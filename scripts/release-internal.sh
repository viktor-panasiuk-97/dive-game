#!/usr/bin/env bash
# Builds committed `main` on the server PC (all checks included) and uploads the AAB to Play internal testing.
# Pass an AAB path to only upload that file, e.g. to retry a failed upload without a rebuild.
set -euo pipefail
cd "$(dirname "$0")/.."

SERVER=admin@192.168.0.22
AAB="${1:-}"

if [ -z "$AAB" ]; then
  git bundle create subdrill.bundle main
  scp subdrill.bundle "$SERVER:E:/subdrill.bundle"
  rm subdrill.bundle
  scp scripts/server/build-production.sh "$SERVER:E:/Android/wsl-subdrill-production.sh"
  ssh -o ServerAliveInterval=30 "$SERVER" "wsl -d Ubuntu -- bash /mnt/e/Android/wsl-subdrill-production.sh"

  AAB="E:/Claude/aab/subdrill-production-$(git rev-parse --short main).aab"
  mkdir -p E:/Claude/aab
  scp "$SERVER:E:/Android/subdrill-production.aab" "$AAB"
  echo "AAB: $AAB"
fi

if [ ! -f "$AAB" ]; then
  echo "AAB not found: $AAB" >&2
  exit 1
fi

echo "### Upload to Play internal testing"
npx eas-cli@latest submit -p android --profile internal --path "$AAB" --non-interactive
