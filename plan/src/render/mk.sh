#!/bin/bash
# pt.c -> pt.wasm. Needs clang with wasm-ld, or: python3 -m ziglang cc --target=wasm32-freestanding
cd "$(dirname "$0")"; clang --target=wasm32 -O3 -ffast-math -fno-finite-math-only -msimd128 -mbulk-memory -nostdlib -fno-builtin -Wl,--no-entry -Wl,--export-memory -Wl,-z,stack-size=1048576 -o pt.wasm pt.c && ls -la pt.wasm
