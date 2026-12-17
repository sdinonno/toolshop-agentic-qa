#!/usr/bin/env bash
# Lints a Maestro web flow against the project rules.
# Manual or CI use only: the flow-generator agent has no shell tool and does not run it.
# Usage: lint_flow.sh <flow.yaml> [more flows...]
# Exit code: 0 = no errors (warnings allowed), 1 = at least one error.
# This is a static check only. It does not run the flow.

set -u

if [ "$#" -eq 0 ]; then
  echo "Usage: $0 <flow.yaml> [more flows...]" >&2
  exit 2
fi

status=0

for file in "$@"; do
  errors=0
  warnings=0
  err()  { echo "  ERROR: $1"; errors=$((errors + 1)); }
  warn() { echo "  WARN:  $1"; warnings=$((warnings + 1)); }

  echo "== $file"
  if [ ! -f "$file" ]; then
    err "file not found"
    status=1
    continue
  fi

  # Placeholder left from the template.
  if grep -qE 'REPLACE_ME|TODO' "$file"; then
    err "template placeholder left (REPLACE_ME or TODO)"
  fi

  # Header: web flows need url: and a --- separator.
  grep -qE '^url:' "$file" || err "missing 'url:' header (web flows)"
  grep -qE '^---[[:space:]]*$' "$file" || err "missing '---' separator after the header"

  # Last top-level command must be assertVisible.
  last_cmd=$(grep -E '^- ' "$file" | tail -n 1)
  case "$last_cmd" in
    "- assertVisible"*) ;;
    *) err "last step is not assertVisible (found: ${last_cmd:-none})" ;;
  esac

  # Language rule: force English near the start.
  grep -qE 'id:[[:space:]]*"?language"?' "$file" || warn "no language selector step found (force English at the start)"
  grep -qE '^- clearState' "$file" || warn "no clearState at the start (state can leak between runs)"

  # Non-ASCII characters in comments usually mean non-English text.
  if LC_ALL=C awk '/^[[:space:]]*#/ && /[\200-\377]/ { found = 1 } END { exit !found }' "$file"; then
    err "non-ASCII characters in a comment (comments must be in English)"
  fi

  # Redundant opens of the same URL.
  opens=$(grep -cE '^- openLink' "$file")
  [ "$opens" -gt 1 ] && warn "openLink used $opens times (redundant steps?)"

  # Fragile selectors.
  grep -qE '^[[:space:]]*point:' "$file" && warn "uses 'point:' coordinates (last resort, say so in the final answer)"
  grep -qE '^[[:space:]]*index:' "$file" && warn "uses 'index:' (positional selector, last resort)"

  # Hidden failures.
  grep -qE '^[[:space:]]*optional:[[:space:]]*true' "$file" && warn "uses 'optional: true' (can hide a real failure)"
  grep -qE '^- retry' "$file" && warn "uses retry (keep it to a single flaky step)"

  # Fixed sleeps do not exist in Maestro web flows, but flag animation waits that replace assertions.
  grep -qE '^- waitForAnimationToEnd' "$file" && warn "waitForAnimationToEnd used (prefer assertVisible / extendedWaitUntil)"

  echo "  -> $errors error(s), $warnings warning(s)"
  [ "$errors" -gt 0 ] && status=1
done

exit $status
