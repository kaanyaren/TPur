#!/bin/bash
set -e

check_file() {
    if [ ! -f "$1" ]; then
        echo "{\"phase\":\"files\",\"ok\":false,\"message\":\"missing $1\"}"
        exit 2
    fi
}

check_file "src/constants.ts"
check_file "src/components/Layout.tsx"
check_file "src/pages/index.tsx"

if ! npm run build >/dev/null 2>&1; then
    echo "{\"phase\":\"build\",\"ok\":false,\"message\":\"build failed\"}"
    exit 3
fi

echo "{\"phase\":\"all\",\"ok\":true,\"message\":\"S01 verification passed\"}"
exit 0
