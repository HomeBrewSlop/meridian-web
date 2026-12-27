#!/usr/bin/env bash
# Meridian — Apple Silicon (macOS arm64) Setup & Launcher
set -euo pipefail

APP_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$APP_DIR"

echo ""
echo "  === Meridian Installer (Apple Silicon · Metal GPU) ==="

if [[ "$(uname -s)" != "Darwin" ]]; then
  echo "Error: install-macos.sh is intended for macOS." >&2
  exit 1
fi
if [[ "$(uname -m)" != "arm64" ]]; then
  echo "Warning: Detected $(uname -m); Meridian macOS builds target Apple Silicon (arm64)."
fi

export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH"

# 1. Node.js LTS
if ! command -v node >/dev/null 2>&1; then
  if command -v brew >/dev/null 2>&1; then
    echo "[1/5] Installing Node.js via Homebrew..."
    brew install node
  else
    echo "Node.js not found. Install Homebrew (https://brew.sh) or Node.js LTS (https://nodejs.org) first." >&2
    exit 1
  fi
else
  echo "[1/5] Node.js found: $(node -v)"
fi

# 2. Pi coding agent CLI
if ! command -v pi >/dev/null 2>&1; then
  echo "[2/5] Installing Pi coding agent (@earendil-works/pi-coding-agent)..."
  npm install -g --ignore-scripts @earendil-works/pi-coding-agent
else
  echo "[2/5] Pi coding agent ready: $(pi --version 2>/dev/null || echo installed)"
fi

# 3. Apple Silicon Metal llama-server (17 MB official release)
LLAMA_DIR="$APP_DIR/bin/llama"
if [[ ! -x "$LLAMA_DIR/llama-server" ]] && ! command -v llama-server >/dev/null 2>&1; then
  echo "[3/5] Downloading llama.cpp b13733 (Apple Silicon Metal)..."
  mkdir -p "$LLAMA_DIR"
  TMP_DIR="$(mktemp -d)"
  curl -fSL "https://github.com/ggml-org/llama.cpp/releases/download/b13733/llama-b13733-bin-macos-arm64.tar.gz" -o "$TMP_DIR/llama.tar.gz"
  tar -xzf "$TMP_DIR/llama.tar.gz" -C "$TMP_DIR"
  BIN_SRC="$(dirname "$(find "$TMP_DIR" -name llama-server -type f | head -n 1)")"
  cp -R "$BIN_SRC"/* "$LLAMA_DIR/"
  chmod +x "$LLAMA_DIR/llama-server"
  rm -rf "$TMP_DIR"
  echo "[3/5] Installed Metal llama-server into $LLAMA_DIR"
else
  echo "[3/5] Metal llama-server already available."
fi

# 4. Electron desktop dependencies
if [[ ! -d "$APP_DIR/node_modules/electron" ]]; then
  echo "[4/5] Installing Electron desktop shell..."
  npm install
else
  echo "[4/5] Electron dependencies ready."
fi

# 5. Install meridian-handoff CLI into ~/.local/bin
mkdir -p "$HOME/.local/bin"
NODE_BIN="$(command -v node)"
cat > "$HOME/.local/bin/meridian-handoff" <<EOF
#!/bin/sh
exec "$NODE_BIN" "$APP_DIR/mcp/handoff-cli.mjs" "\$@"
EOF
chmod +x "$HOME/.local/bin/meridian-handoff"
echo "[5/5] Installed meridian-handoff CLI to ~/.local/bin/meridian-handoff"

echo ""
echo "Launching Meridian... (Tip: run 'npm run build:mac' to create a native .dmg installer!)"
nohup npm start >/dev/null 2>&1 &
