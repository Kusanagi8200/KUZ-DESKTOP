#!/usr/bin/env bash
set -Eeuo pipefail
test "$(hostname -s | tr '[:upper:]' '[:lower:]')" = fhc2
test "$(id -u)" -eq 0
printf '\n\n##### SECTION RESULTS FOR ASSISTANT ######\n'
echo STEP_ID=KUZ-DESKTOP-01A
grep '^PRETTY_NAME=' /etc/os-release
free -h
nvidia-smi --query-gpu=name,driver_version,memory.total,memory.used,memory.free --format=csv
systemctl show kuz-tensa.service -p ActiveState -p SubState -p MainPID
ss -lntp
find /opt /usr/local/bin /root -maxdepth 6 -type f \( -name llama-server -o -name extensa \) -executable -print
echo STEP_STATUS=PASS
echo SYSTEM_MODIFIED=0
echo NEXT_ACTION=INFERENCE_API_QUALIFICATION
