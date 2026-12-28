#!/usr/bin/env bash
# Membangun situs lalu menerbitkan isi out/ ke branch gh-pages.
set -euo pipefail
cd "$(dirname "$0")/.."

npm run build
touch out/.nojekyll

git fetch -q origin gh-pages 2>/dev/null || true
parent=$(git rev-parse -q --verify refs/remotes/origin/gh-pages || true)

index=$(mktemp -u)
trap 'rm -f "$index"' EXIT
GIT_INDEX_FILE=$index git --work-tree=out add -A -f .
tree=$(GIT_INDEX_FILE=$index git write-tree)
commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "deploy: $(git rev-parse --short HEAD)")

git push origin "$commit:refs/heads/gh-pages"
