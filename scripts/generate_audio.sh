#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Keep HuggingFace model cache on /mnt/D if available & root disk is tight
if [ -z "${HF_HOME:-}" ] && [ -d "/mnt/D" ] && [ -w "/mnt/D" ]; then
  export HF_HOME="/mnt/D/.cache/huggingface"
  mkdir -p "$HF_HOME"
fi

UV_BIN="${UV_BIN:-$(command -v uv || echo "$HOME/.local/bin/uv")}"

exec "$UV_BIN" run \
  --with vieneu \
  --with edge-tts \
  --with faster-whisper \
  --with imageio-ffmpeg \
  --with scipy \
  --with soundfile \
  python "$SCRIPT_DIR/generate_audio.py" "$@"

