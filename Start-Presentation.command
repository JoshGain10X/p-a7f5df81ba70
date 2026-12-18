#!/bin/bash
cd "$(dirname "$0")" || exit 1

if ! command -v python3 >/dev/null 2>&1; then
  echo ""
  echo "  python3 was not found on this Mac."
  echo "  Fix: run  xcode-select --install  in Terminal (or install Python 3 from python.org)."
  echo ""
  read -r -p "Press Return to close..."
  exit 1
fi

python3 server.py --open
