#!/usr/bin/env bash
# Smoke test for the Docker Compose infrastructure (docker-compose.yml).
#
# Starts PostgreSQL and RabbitMQ in an isolated Compose project, waits for
# their health checks, verifies each service answers real requests, then
# tears everything down (containers and volumes).
#
# Usage: scripts/test-infra.sh
# Ports can be overridden to avoid clashes with services already running:
#   POSTGRES_PORT=55432 RABBITMQ_PORT=55672 RABBITMQ_MANAGEMENT_PORT=55673 scripts/test-infra.sh

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"

PROJECT="hookflow-infra-test-$$"
ENV_FILE="$(mktemp)"

# Test-only values; independent of any local .env.
cat > "$ENV_FILE" <<EOF
POSTGRES_DB=hookflow_test
POSTGRES_USER=hookflow_test
POSTGRES_PASSWORD=test-password
POSTGRES_PORT=${POSTGRES_PORT:-55432}
RABBITMQ_USER=hookflow_test
RABBITMQ_PASSWORD=test-password
RABBITMQ_VHOST=hookflow_test
RABBITMQ_PORT=${RABBITMQ_PORT:-55672}
RABBITMQ_MANAGEMENT_PORT=${RABBITMQ_MANAGEMENT_PORT:-55673}
EOF

compose() { docker compose -p "$PROJECT" --env-file "$ENV_FILE" -f docker-compose.yml "$@"; }

cleanup() {
  compose down -v --remove-orphans >/dev/null 2>&1 || true
  rm -f "$ENV_FILE"
}
trap cleanup EXIT

fail() { echo "FAIL: $*" >&2; compose ps >&2 || true; compose logs --tail=50 >&2 || true; exit 1; }
pass() { echo "ok - $*"; }

# 1. Configuration is valid and missing secrets are rejected.
compose config -q || fail "docker-compose.yml is not valid"
pass "compose file is valid"

if POSTGRES_PASSWORD= docker compose -p "$PROJECT" --env-file /dev/null -f docker-compose.yml config -q >/dev/null 2>&1; then
  fail "compose must refuse to start without POSTGRES_PASSWORD"
fi
pass "missing passwords are rejected"

# 2. Named volumes are declared for persistent data.
volumes="$(compose config --volumes)"
grep -qx "postgres-data" <<<"$volumes" || fail "named volume postgres-data missing"
grep -qx "rabbitmq-data" <<<"$volumes" || fail "named volume rabbitmq-data missing"
pass "named volumes declared"

# 3. Services start and become healthy.
compose up -d --wait --wait-timeout 180 || fail "services did not become healthy"
for svc in postgres rabbitmq; do
  id="$(compose ps -q "$svc")"
  status="$(docker inspect -f '{{.State.Health.Status}}' "$id")"
  [ "$status" = "healthy" ] || fail "$svc is $status"
  # A crash during first boot is hidden by restart: unless-stopped; catch it.
  restarts="$(docker inspect -f '{{.RestartCount}}' "$id")"
  [ "$restarts" = "0" ] || fail "$svc restarted $restarts time(s) during startup"
  pass "$svc is healthy (no restarts)"
done

# 4. PostgreSQL accepts authenticated queries on the configured database.
result="$(compose exec -T postgres psql -U hookflow_test -d hookflow_test -tAc 'SELECT 1')"
[ "$result" = "1" ] || fail "PostgreSQL query returned '$result'"
pass "PostgreSQL answers queries"

# 5. RabbitMQ has the configured vhost and user.
compose exec -T rabbitmq rabbitmqctl -q list_vhosts | grep -qx "hookflow_test" \
  || fail "RabbitMQ vhost hookflow_test missing"
compose exec -T rabbitmq rabbitmqctl -q authenticate_user hookflow_test test-password >/dev/null \
  || fail "RabbitMQ user cannot authenticate"
pass "RabbitMQ vhost and credentials configured"

echo "All infrastructure checks passed."
