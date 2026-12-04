#!/usr/bin/env bash
# Static design preview for GitHub Pages: public pages only, no server.
#   BASE_PATH=/pregiocrest SITE_URL=https://<user>.github.io/pregiocrest npm run build:preview
# Output: ./out (with .nojekyll). Server-only routes are moved aside during the export and
# always restored afterwards.
set -euo pipefail
cd "$(dirname "$0")/.."

STASH=".preview-stash"
ROUTES=("app/api" "app/keystatic" "app/(site)/members/verify")
restore() {
  for r in "${ROUTES[@]}"; do
    if [ -e "$STASH/$r" ]; then mkdir -p "$(dirname "$r")"; mv "$STASH/$r" "$r"; fi
  done
  rm -rf "$STASH"
}
trap restore EXIT

for r in "${ROUTES[@]}"; do
  if [ -e "$r" ]; then mkdir -p "$STASH/$(dirname "$r")"; mv "$r" "$STASH/$r"; fi
done

rm -rf out
NEXT_PUBLIC_STATIC_PREVIEW=1 \
NEXT_PUBLIC_BASE_PATH="${BASE_PATH-/pregiocrest}" \
NEXT_PUBLIC_SITE_URL="${SITE_URL:-https://digitalsmartdesk-cmyk.github.io/pregiocrest}" \
  npx next build
touch out/.nojekyll
echo "Static preview written to ./out"
