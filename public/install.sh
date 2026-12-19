#!/bin/sh

set -eu

REPOSITORY_URL="https://github.com/FaultPlane/FaultPlane.git"

log() {
  printf '[FaultPlane] %s\n' "$1"
}

fail() {
  printf '[FaultPlane] ERROR: %s\n' "$1" >&2
  exit 1
}

case "$(uname -s)" in
  Linux) ;;
  *) fail "This installer supports Linux only; macOS is not currently supported."
    ;;
esac

for dependency in git go mktemp install; do
  if ! command -v "$dependency" >/dev/null 2>&1; then
    fail "Required command '$dependency' was not found. Install it and retry."
  fi
done

if [ -n "${FAULTPLANE_INSTALL_DIR:-}" ]; then
  INSTALL_DIR=$FAULTPLANE_INSTALL_DIR
else
  : "${HOME:?HOME is not set. Set FAULTPLANE_INSTALL_DIR and retry.}"
  INSTALL_DIR="$HOME/.local/bin"
fi

WORK_DIR=$(mktemp -d "${TMPDIR:-/tmp}/faultplane-install.XXXXXX")
trap 'rm -rf "$WORK_DIR"' EXIT
trap 'exit 1' HUP INT TERM

SOURCE_DIR="$WORK_DIR/FaultPlane"
STAGED_BINARY="$WORK_DIR/faultplane"

log "Cloning FaultPlane source."
git clone --depth 1 "$REPOSITORY_URL" "$SOURCE_DIR"

log "Building the FaultPlane daemon."
(
  cd "$SOURCE_DIR"
  go build -o "$STAGED_BINARY" ./cmd/daemon
)

mkdir -p "$INSTALL_DIR"
install -m 0755 "$STAGED_BINARY" "$INSTALL_DIR/faultplane"

log "Installed FaultPlane at $INSTALL_DIR/faultplane"
case ":${PATH:-}:" in
  *":$INSTALL_DIR:"*) ;;
  *) log "Add $INSTALL_DIR to PATH to run 'faultplane' from any shell." ;;
esac
