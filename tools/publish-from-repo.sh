#!/bin/sh
# Publish the registry `web` package FROM this repo (source of
# truth = repo tag). Never hand-copy files into the registry
# tree: drift is how docs and code split. Usage:
#   tools/publish-from-repo.sh <zepa-packages-checkout> <version>
# Example: tools/publish-from-repo.sh ~/zepa-packages 0.2.0
set -eu
REGISTRY="${1:?usage: publish-from-repo.sh <zepa-packages-checkout> <version>}"
VERSION="${2:?usage: publish-from-repo.sh <zepa-packages-checkout> <version>}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PKG="$REGISTRY/packages/web"
mkdir -p "$PKG/src" "$PKG/tests"
cp "$ROOT/src/main.zp" "$PKG/src/main.zp"
cp "$ROOT/tests/main_test.zp" "$PKG/tests/main_test.zp"
cp "$ROOT/README.md" "$PKG/README.md"
cp "$ROOT/README_MM.md" "$PKG/README_MM.md"
cp "$ROOT/LICENSE" "$PKG/LICENSE"
# Version lives in three places and must agree: this repo's
# zepa.toml, the registry package zepa.toml, and the pack.py spec.
# Bump all three in the release commit, then pack + validate.
sed -i.bak "s/^version = .*/version = \"$VERSION\"/" "$PKG/zepa.toml" && rm -f "$PKG/zepa.toml.bak"
grep -q "\"name\": \"web\", \"version\": \"$VERSION\"" "$REGISTRY/tools/pack.py" || {
  echo "pack.py web spec is not $VERSION - bump it in the release commit first" >&2; exit 1; }
cd "$REGISTRY" && python3 tools/pack.py && python3 tools/pack.py --check && python3 tools/validate.py
echo "web $VERSION packed from repo; push registry via Browser, then bump scaffold pin"
