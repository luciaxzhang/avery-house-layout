#!/bin/sh
# Makes a small copy of every photo so the page loads quickly.
# The full-size photo still opens when someone clicks it.
cd "$(dirname "$0")" || exit 1
for photo in images/*/*.jpg; do
  case "$photo" in images/small/*) continue ;; esac
  small="images/small/${photo#images/}"
  mkdir -p "$(dirname "$small")"
  sips -Z 900 -s format jpeg -s formatOptions 60 "$photo" --out "$small" >/dev/null
done
