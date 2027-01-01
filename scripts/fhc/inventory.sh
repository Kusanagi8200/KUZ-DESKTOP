#!/usr/bin/env bash
set -Eeuo pipefail
test "$(hostname -s | tr '[:upper:]' '[:lower:]')" = fhc
test "$(id -u)" -ne 0
printf '\n\n##### SECTION RESULTS FOR ASSISTANT ######\n'
echo STEP_ID=KUZ-DESKTOP-02A
grep '^PRETTY_NAME=' /etc/os-release
printf 'SESSION_TYPE=%s\nDESKTOP=%s\n' "${XDG_SESSION_TYPE:-unknown}" "${XDG_CURRENT_DESKTOP:-unknown}"
for cmd in xdotool python3 ssh curl; do command -v "$cmd" || true; done
getconf GNU_LIBC_VERSION
echo STEP_STATUS=INVENTORY_COMPLETE
echo SYSTEM_MODIFIED=0
echo NEXT_ACTION=DESKTOP_COMPATIBILITY_REVIEW
