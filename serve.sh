#!/usr/bin/env bash
set -euo pipefail

PORT=${PORT:-4173}
ROOT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"

cd "$ROOT_DIR"
python3 -m http.server "$PORT"
