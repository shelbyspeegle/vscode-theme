#!/usr/bin/env bash
# Rasterize the Marketplace icon from scripts/icon.svg -> icon.png (128x128).
# Re-run after editing icon.svg:  bash scripts/build-icon.sh
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
rsvg-convert -w 128 -h 128 "$here/icon.svg" -o "$here/../icon.png"
echo "Wrote icon.png (128x128)"
