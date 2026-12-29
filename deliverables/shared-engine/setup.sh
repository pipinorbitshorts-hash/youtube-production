#!/bin/sh
# One-time setup for the Shorts engine. Everything is free and open source.
cd "$(dirname "$0")" && npm i --no-audit --no-fund --silent && pip install -q numpy scipy soundfile kokoro-onnx 2>&1 | grep -v WARNING
mkdir -p ~/tts && cd ~/tts && for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s $f ] || curl -sSL -O https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done; ls -la ~/tts
