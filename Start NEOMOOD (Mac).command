#!/bin/bash
# Double-click to run the NEOMOOD store on this computer.
cd "$(dirname "$0")"
export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is required. Install the LTS version from https://nodejs.org, then double-click this file again."
  open "https://nodejs.org"
  read -r -p "Press Enter to close…"
  exit 1
fi
node scripts/launch.mjs
read -r -p "Press Enter to close…"
