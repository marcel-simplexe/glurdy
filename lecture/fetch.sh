#!/bin/sh
set -eu
d=${1:?dossier de travail privé}
mkdir -p "$d"
cd "$d"
get() {
  test -s "$1" || curl -fLsS --retry 2 "$2" -o "$1.part" && { test -s "$1" || mv "$1.part" "$1"; }
}
hf=https://huggingface.co
get Apache "$hf/Qwen/Qwen2.5-0.5B-Instruct-GGUF/raw/main/LICENSE"
get llama https://raw.githubusercontent.com/ggml-org/llama.cpp/master/LICENSE
get Microsoft https://raw.githubusercontent.com/microsoft/unilm/master/LICENSE
get Qwen.gguf "$hf/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/main/qwen2.5-0.5b-instruct-q4_k_m.gguf"
get E5.gguf "$hf/keisuke-miyako/multilingual-e5-small-gguf-q4_k_m/resolve/main/multilingual-e5-small-Q4_k_m.gguf"
get tokenizer.json "$hf/intfloat/multilingual-e5-small/resolve/main/tokenizer.json"
if test "${2:-}" = compare; then
  get Smol.gguf "$hf/bartowski/SmolLM2-135M-Instruct-GGUF/resolve/main/SmolLM2-135M-Instruct-Q4_K_M.gguf"
fi
