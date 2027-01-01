# ACCEPTANCE TESTS

## CHECKPOINT - 2027-01-01 / KUZ-DESKTOP-04F-D

The existing Extensa service was kept running. Tests used synthetic images, simulated native actions or read-only inference; no real desktop input was executed.

| Test | Result |
| --- | --- |
| Text and solid image API qualification (01C) | PASS |
| Initial unrestricted coordinate grounding (01D) | 2/3 |
| Initial normalized structured grounding (01E) | 5/10 |
| Higher generation budget trial (01F, 1024) | 4/5 |
| Native point-marker protocol, thinking disabled (01H) | 15/15 |
| Native general action schema comparison (04F-A) | 0/10, invalid effect |
| Specialized single-click schema (04F-A) | 10/10; maximum 0.89 px error |
| Proposal module unit tests (04F-B-R2) | 7/7 |
| Multicible image inference, EN/FR (04F-B-R2) | 12/12 |
| Native guard integration (04F-C) | 9/9 |
| Non-regression run (04F-C) | 294/294 |
| Remote profile and guard run (04F-D) | 16/16 |
| Actual native connection setup, text and image inference (04F-D) | PASS |

Counts belong to individual runs; overlapping tests must not be added as independent evidence. The reported pixel errors refer to synthetic 800 x 600 fixtures, not a real multi-monitor screen.

## SAFETY CASES

The integration tests cover invalid structure, coordinate bounds, ambiguous or absent buttons, mismatched coordinates, missing local control sharing, stale observation and rejected approval. The specialized button path was tested with mock control snapshots and simulated input, without a real click.

## PENDING ACCEPTANCE

- Isolated Electron build, sandbox and non-root launch.
- Actual X11 capture, correct monitor geometry and scaling.
- French speech, microphone and local transcription.
- Real approval preview, denial, cancellation, stale target and bounded successful input on a disposable fixture.
- General multi-step actions and unsupported/ambiguous scenarios.
- Managed tunnel recovery and loss-of-inference behavior.
- Final read-only service PID/availability and resource checks.

[Latest sanitized GoGit result](../reports/terminal/latest.txt).
