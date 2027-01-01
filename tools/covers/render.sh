#!/usr/bin/env bash
#
# 픽셀 표지를 PNG(2400x1260)로 그린다. macOS 의 Google Chrome 이 필요하다.
#
# Usage: bash tools/covers/render.sh <장면 이름> <저장할 PNG>
#   예)  bash tools/covers/render.sh chillasql assets/img/2027-01-01/chillasql-cover.png
#
# 새 표지는 scenes/ 에 <장면 이름>.js 를 만들고, parts.js 의 소품을 놓는 scene() 함수를 적는다.

set -eu

if [ $# -ne 2 ]; then
  sed -n '3,8p' "$0"
  exit 1
fi

dir="$(cd "$(dirname "$0")" && pwd)"
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"

if [ ! -f "$dir/scenes/$1.js" ]; then
  echo "장면을 찾을 수 없습니다: $dir/scenes/$1.js" >&2
  exit 1
fi

mkdir -p "$(dirname "$2")"
out="$(cd "$(dirname "$2")" && pwd)/$(basename "$2")"
profile="$(mktemp -d)"
trap 'rm -rf "$profile"' EXIT

# avatar.png 를 읽어 배경을 지우므로 로컬 파일 접근을 허용한다.
"$chrome" --headless=new --user-data-dir="$profile" --allow-file-access-from-files \
  --hide-scrollbars --force-device-scale-factor=2 --window-size=1200,630 \
  --virtual-time-budget=5000 --screenshot="$out" "file://$dir/cover.html?$1" 2>/dev/null

echo "$out"
