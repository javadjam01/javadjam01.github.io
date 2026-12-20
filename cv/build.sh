#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd -- "$SCRIPT_DIR/.." && pwd)"
INPUT_HTML="$SCRIPT_DIR/cv.html"
OUTPUT_PDF="${1:-$REPO_ROOT/Mohammad-Javad-Jamshidian-CV.pdf}"

if [[ ! -f "$INPUT_HTML" ]]; then
  echo "Error: missing template at $INPUT_HTML" >&2
  exit 1
fi

CHROME_BIN=""
for candidate in google-chrome chromium chromium-browser; do
  if command -v "$candidate" >/dev/null 2>&1; then
    CHROME_BIN="$candidate"
    break
  fi
done

if [[ -z "$CHROME_BIN" ]]; then
  echo "Error: no Chrome/Chromium binary found (checked google-chrome, chromium, chromium-browser)." >&2
  exit 1
fi

"$CHROME_BIN" \
  --headless=new \
  --disable-gpu \
  --allow-file-access-from-files \
  --no-pdf-header-footer \
  --print-to-pdf="$OUTPUT_PDF" \
  "file://$INPUT_HTML"

if command -v pdfinfo >/dev/null 2>&1; then
  PAGES="$(pdfinfo "$OUTPUT_PDF" | awk '/^Pages:/ {print $2}')"
  SIZE="$(pdfinfo "$OUTPUT_PDF" | awk '/^Page size:/ {sub(/^Page size:[[:space:]]*/, ""); print}')"
  echo "Built: $OUTPUT_PDF ($PAGES page(s), $SIZE)"
  if [[ "$PAGES" != "1" ]]; then
    echo "Warning: CV spilled to $PAGES pages (expected 1). Tighten spacing or text in cv/cv.html." >&2
    exit 2
  fi
else
  echo "Built: $OUTPUT_PDF"
fi
