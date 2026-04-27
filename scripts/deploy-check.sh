#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${1:-http://localhost:3000}"

echo "Checking health endpoint: ${BASE_URL}/api/health"
curl -fsS "${BASE_URL}/api/health" | sed 's/.*/OK: &/'

echo "Checking dashboard endpoint: ${BASE_URL}/api/dashboard"
curl -fsS "${BASE_URL}/api/dashboard" > /tmp/opc-dashboard.json

echo "Smoke check passed"
