#!/usr/bin/env bash
set -euo pipefail
WARN="${1:-80}"
df -P -h | awk -v warn="$WARN" 'NR==1 || NR>1 { print $0 }'
