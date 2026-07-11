#!/usr/bin/env bash
# One-time GitHub setup for Quantitative Intelligence Lab
set -euo pipefail

REPO="ThaboMike/quantitative-intelligence-lab"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

cd "$ROOT"

if ! gh auth status &>/dev/null; then
  echo "Authenticate with GitHub first:"
  echo "  gh auth login"
  exit 1
fi

echo "Creating repository (if needed)..."
gh repo create "$REPO" --public \
  --description "Quantitative Intelligence Lab — institutional quant research showcase" \
  --source=. --remote=origin --push 2>/dev/null || git push -u origin main

echo "Enabling GitHub Pages (GitHub Actions source)..."
gh api "repos/${REPO}/pages" -X POST \
  -f build_type=workflow \
  -f source[branch]=main \
  -f source[path]=/ 2>/dev/null || \
gh api "repos/${REPO}/pages" -X PUT \
  -f build_type=workflow 2>/dev/null || true

echo ""
echo "Done! After CI completes, your site will be at:"
gh api "repos/${REPO}/pages" --jq '.html_url // "https://thabomike.github.io/quantitative-intelligence-lab/"' 2>/dev/null || \
  echo "https://thabomike.github.io/quantitative-intelligence-lab/"
