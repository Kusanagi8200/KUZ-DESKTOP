# ROADMAP

Checkpoint: **2027-01-01 / 10B / PARTIAL QUALIFICATION**

| Phase | Scope | State |
| --- | --- | --- |
| 00-04F-D | Inventory, upstream import, inference and guarded proposal tests | PASS |
| 05E-R2 | X11 handoff source publication | PASS |
| 06 | Isolated Electron build and graphical launch | PASS |
| 08 | Firefox identity, activation and local adaptation | PARTIAL PASS |
| 09 | Local Whisper installation and first French voice action | PARTIAL PASS |
| 10 | Consecutive requests and runtime tracing | IN PROGRESS |
| 11 | Dedicated safety and end-to-end acceptance | PENDING |
| 12 | Source publication, reproducible installer and release | PENDING |

## CURRENT BLOCKER

Opening a Firefox tab succeeds with text and voice. A subsequent request to open github.com fails in both modes. The 10A/10B review confirmed the active voice build, active Whisper service, reset of busy/waiting in finish(), and an empty runtime log. The pre-bind focus check is a suspected cause, not a confirmed diagnosis.

## NEXT GATES

1. Inspect IPC submission and remote client lifecycle (10C).
2. Add sanitized stage tracing and reproduce the second-request failure.
3. Correct the confirmed cause while retaining Firefox identity checks and input guards.
4. Qualify consecutive text requests, URL navigation, scrolling, voice rearming and cancellation.
5. Test denial, stale target, multiple Firefox windows, non-target windows and inference loss.
6. Verify Extensa routing per request, publish local changes, reconcile deployment and documentation, and qualify recovery.

No production release or training is authorized by this roadmap. [Latest execution report](../reports/terminal/latest.txt).
