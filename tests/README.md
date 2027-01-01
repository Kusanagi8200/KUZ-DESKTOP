# ACCEPTANCE TESTS

## CHECKPOINT - 2027-01-01 / KUZ-DESKTOP-04F-D

At the historical 04F-D checkpoint, the existing Extensa service was kept running. Tests used synthetic images, simulated native actions or read-only inference; no real desktop input was executed.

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

## LATER QUALIFICATION - 10B

| Test | Result |
| --- | --- |
| Isolated Electron build and graphical launch | PASS |
| Firefox identity and activation (08G/08H) | PASS |
| Voice build regression (09L) | 2144 passed, 26 skipped, 0 failed / 2170 |
| Whisper CPU compilation, model and loopback service (09P-09S) | PASS |
| First tab creation, text and French voice | OBSERVED PASS |
| Second request to navigate to github.com, text and voice | FAIL |
| Dedicated Firefox voice and repeated-request acceptance | PENDING |

General regression counts do not prove the new mode is fully qualified. The 10B runtime log was empty; root cause remains open.

## PENDING ACCEPTANCE

- Final sandbox and reproducible non-root installation review.
- Actual X11 capture, correct monitor geometry and scaling.
- French speech continuity, microphone rearming and repeated URL navigation.
- Real approval preview, denial, cancellation, stale target and bounded successful input on a disposable fixture.
- General multi-step actions and unsupported/ambiguous scenarios.
- Managed tunnel recovery and loss-of-inference behavior.
- Final read-only service PID/availability and resource checks.

[Latest sanitized GoGit result](../reports/terminal/latest.txt).
