#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

PORT="${POSTGRES_PORT:-5433}"
CONTAINER="bautackt-db"
VOLUME="bautackt-pgdata"
IMAGE="docker.io/library/postgres:17-alpine"
LOCAL_URL="postgres://bautackt:bautackt@127.0.0.1:${PORT}/bautackt"

use_docker() {
  command -v docker >/dev/null 2>&1 && docker info >/dev/null 2>&1
}

wait_ready_podman() {
  for _ in $(seq 1 30); do
    if podman exec "$CONTAINER" pg_isready -U bautackt -d bautackt >/dev/null 2>&1; then
      return 0
    fi
    sleep 1
  done
  echo "[db:local] Postgres did not become ready in time" >&2
  return 1
}

start_db() {
  if use_docker; then
    POSTGRES_PORT="$PORT" docker compose up -d --wait
  elif command -v podman >/dev/null 2>&1; then
    if podman container exists "$CONTAINER"; then
      podman start "$CONTAINER" >/dev/null
    else
      podman run -d \
        --name "$CONTAINER" \
        -e POSTGRES_USER=bautackt \
        -e POSTGRES_PASSWORD=bautackt \
        -e POSTGRES_DB=bautackt \
        -p "127.0.0.1:${PORT}:5432" \
        -v "${VOLUME}:/var/lib/postgresql/data" \
        "$IMAGE" >/dev/null
    fi
    wait_ready_podman
  else
    echo "[db:local] Neither a usable docker daemon nor podman was found" >&2
    exit 1
  fi

  DATABASE_URL="$LOCAL_URL" DATABASE_URL_UNPOOLED="" node db/migrate.mjs
  echo "[db:local] ready at $LOCAL_URL"
}

stop_db() {
  if use_docker; then
    docker compose down
  elif command -v podman >/dev/null 2>&1; then
    podman stop "$CONTAINER" >/dev/null 2>&1 || true
  fi
}

reset_db() {
  if use_docker; then
    docker compose down -v
  elif command -v podman >/dev/null 2>&1; then
    podman rm -f "$CONTAINER" >/dev/null 2>&1 || true
    podman volume rm -f "$VOLUME" >/dev/null 2>&1 || true
  fi
  start_db
}

case "${1:-up}" in
  up) start_db ;;
  down) stop_db ;;
  reset) reset_db ;;
  *)
    echo "Usage: $0 {up|down|reset}" >&2
    exit 1
    ;;
esac
