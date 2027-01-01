# INSTALLATION GATES

Checkpoint: **2027-01-01 / KUZ-DESKTOP-04F-D / PASS**.

## VERIFIED ENVIRONMENT

| Component | State |
| --- | --- |
| FHC2 inventory and active Extensa API | PASS |
| FHC X11 desktop inventory | PASS |
| Host resolution and strict SSH relay from the FHC administrator | PASS |
| Loopback SSH tunnel and health probe | PASS |
| OpenSky v0.9.22 subtree import | PASS |
| Isolated Node.js 22.24.0 test runtime on FHC | PASS |
| Native request protocol and synthetic image tests | PASS |
| Specialized visual module and local guard tests | PASS |
| Remote provider selection and actual inference probes | PASS |

Development location on FHC: `/opt/KUZ-DESKTOP/development/KUZ-DESKTOP`, branch `develop`. The app subtree is `upstream/opensky`. The Node.js test runtime is isolated from the system Node.js installation.

The fork baseline is on GitHub; local adaptations were not yet committed or pushed at this checkpoint.

## BUILD AND INSTALLATION - PENDING

1. Preserve and publish the qualified development changes on the development branch after review.
2. Synchronize GoGit reporting checkout with documentation updates, using fast-forward only.
3. Prepare the separate KUZ-DESKTOP Electron identity, isolated data directory and disabled upstream auto-updates.
4. Verify the pinned dependency lockfile, runtime compatibility, required packages and sandbox support; build in an isolated environment.
5. Install and launch under the logged-in desktop user, not root. Do not disable the Electron sandbox.
6. Select the verified OpenAI-compatible profile in the native connection settings (see [configuration](../config/README.md)). Enable local control sharing only with operator consent.
7. Test a non-sensitive desktop fixture first: capture, correct display selection, explicit named controls, cancellation, stale view, allowed and rejected actions.
8. Qualify French voice and microphone behavior, then test bounded administration workflows.
9. Review logs, rollback procedures and release documentation before production acceptance.

## CONSTRAINTS

- FHC2 remains headless and inference-only.
- Temporary SSH forwarding is validated; permanent managed tunnel setup is not yet qualified.
- No second LLM download, Extensa restart or training is required by these steps.
- No complete Electron build, application installation or real graphical action has been validated yet.

Upstream references: [Linux](https://github.com/saadkamal/opensky/blob/73c2d1f154dba102e08976300aff4f259f5221ff/docs/linux.md) and [local inference](https://github.com/saadkamal/opensky/blob/73c2d1f154dba102e08976300aff4f259f5221ff/docs/local.md).
