#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(pwd)"
FAIL=0

echo "Verifying S01 (Project Scaffold)"

if [ ! -f package.json ]; then
  echo "ERROR: package.json not found"
  FAIL=1
else
  echo "- package.json found"
fi

# Check for index page in either pages/index.tsx or src/pages/index.tsx
if [ -f pages/index.tsx ]; then
  INDEX=pages/index.tsx
elif [ -f src/pages/index.tsx ]; then
  INDEX=src/pages/index.tsx
else
  echo "ERROR: pages/index.tsx not found"
  FAIL=1
fi

if [ "$FAIL" -ne 0 ]; then
  echo "One or more verification checks failed."
  exit 2
fi

# Check for Turkish strings in index
if grep -q -E "Merhaba|Bilgi Yarışı|Hoşgeldin|Başla|Bilgi Yarışı" "$INDEX"; then
  echo "- Turkish strings found in $INDEX"
else
  echo "ERROR: Turkish strings not found in $INDEX"
  FAIL=1
fi

# Check for constants file
if [ -f src/constants.ts ]; then
  CONST=src/constants.ts
elif [ -f constants.ts ]; then
  CONST=constants.ts
else
  echo "ERROR: constants.ts or src/constants.ts not found"
  FAIL=1
fi

if [ "$FAIL" -ne 0 ]; then
  echo "One or more verification checks failed."
  exit 2
fi

# Check constants contain 6 category entries (simple heuristic: count 'id:' or 'name:')
CNT=$(grep -E "id\s*[:=]|name\s*[:=]" "$CONST" | wc -l || true)
if [ "$CNT" -ge 6 ]; then
  echo "- Found category-like entries in $CONST (lines matching id/name >=6): $CNT"
else
  echo "ERROR: constants file does not appear to contain 6 category entries (matches: $CNT)"
  FAIL=1
fi

if [ "$FAIL" -ne 0 ]; then
  echo "Verification failed."
  exit 2
fi

echo "S01 verification passed: scaffold files present and Turkish UI strings detected."
exit 0
