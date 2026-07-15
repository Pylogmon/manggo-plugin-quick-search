#!/usr/bin/env bash

set -euo pipefail

root_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
dist_dir="$root_dir/dist"
output="$dist_dir/manggo-plugin-quick-search.mplugin"

mkdir -p "$dist_dir"

(
  cd "$root_dir"
  zip -j -q "$output" manggo.plugin.json main.js
)

echo "Created $output"
