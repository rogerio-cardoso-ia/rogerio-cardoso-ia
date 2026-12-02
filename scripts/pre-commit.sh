#!/bin/sh
# Install: ln -s ../../scripts/pre-commit.sh .git/hooks/pre-commit
LIST="$HOME/.config/public-denylist.txt"
[ -f "$LIST" ] || { echo "Warning: $LIST not found, deny-list check skipped"; exit 0; }
if git diff --cached -U0 | grep -i -n -F -f "$LIST"; then
  echo "Blocked term in staged changes. Remove it before committing."
  exit 1
fi
