# KUZ-DESKTOP

![LINUX](https://img.shields.io/badge/LINUX-black?style=flat-square) ![X11](https://img.shields.io/badge/X11-grey?style=flat-square) ![OPENSKY](https://img.shields.io/badge/OPENSKY-v0.9.22-blue?style=flat-square) ![EXTENSA](https://img.shields.io/badge/EXTENSA-red?style=flat-square) ![STATUS](https://img.shields.io/badge/STATUS-DEVELOPMENT-grey?style=flat-square)

BUILD LOCAL. KEEP CONTROL. OWN THE STACK.

---

<details>
<summary><h4><b><code>OBJECTIVE</code></b></h4></summary>

KUZ-DESKTOP is the desktop-control component of THE KUZ NETWORK. It targets voice- and text-assisted control of the FHC Linux administration workstation, using the existing Extensa / Qwen4-35B-A3B inference service on the headless FHC2 server.

The graphical session and input execution remain on FHC. FHC2 performs inference only.

</details>

<details>
<summary><h4><b><code>OPENSKY FORK</code></b></h4></summary>

Based on [OpenSky](https://github.com/saadkamal/opensky) v0.9.22, imported as a Git subtree under [upstream/opensky](upstream/opensky) with its upstream history and [MIT license](upstream/opensky/LICENSE) preserved.

KUZ-specific development uses a separate local `develop` branch. The imported upstream code is published; the X11 handoff adaptation was published at 05E-R2 (development commit `03248892397996d853dd27ddc8616bc93f6660fa`). Subsequent Firefox and voice adaptations remain locally built and tested, pending source publication.

[Upstream provenance and adaptation](docs/UPSTREAM.md)

</details>

<details>
<summary><h4><b><code>ARCHITECTURE</code></b></h4></summary>

```mermaid
flowchart LR
  U[Operator] --> F[FHC / KUZ-DESKTOP]
  U --> W[Whisper.cpp / local speech recognition]
  W --> F
  F --> G[X11 / authorized Firefox window]
  F <-->|SSH tunnel / loopback API| S[FHC2 / Extensa]
  S --> M[Qwen4-35B-A3B]
  G --> A[Local approval and input execution]
```

[Architecture](docs/ARCHITECTURE.md) | [Configuration](config/README.md)

</details>

<details>
<summary><h4><b><code>INSTALLATION AND QUALIFICATION</code></b></h4></summary>

**Checkpoint: 2027-01-01 / KUZ-DESKTOP-10B - FUNCTIONAL PROTOTYPE / PARTIAL QUALIFICATION**

| Gate | Result |
| --- | --- |
| FHC / FHC2 inventory, SSH relay | PASS |
| Earlier text and image inference | PASS |
| Specialized coordinate proposal / native guard | 12/12 and 9/9 tests |
| Electron build and graphical installation | PASS |
| Firefox executable identity and X11 activation | PASS |
| Latest local voice build regression suite | 2170 total, 2144 passed, 26 skipped, 0 failed |
| Whisper.cpp CPU build and multilingual base model | PASS |
| Whisper systemd service, loopback HTTP 200 | PASS |
| First real text and French voice action: new Firefox tab | OBSERVED PASS |
| Second request: navigate to github.com, text or voice | FAIL |
| Continuous voice and full security acceptance | PENDING |

**`CURRENT IMPLEMENTATION`**

FHC runs Linux Mint 21.3 / Cinnamon X11, Electron and adapted OpenSky. Firefox targeting checks executable, window ID and process identity. Whisper.cpp converts French speech into text locally; it does not replace Extensa or Qwen4. The multilingual base model runs on CPU with six threads in a non-root systemd service on loopback port 8178. FHC2 remains the shared inference node.

**`OPEN ISSUES AND NEXT STEPS`**

- Diagnose consecutive requests: first tab creation works, subsequent navigation fails in both text and voice modes.
- Inspect IPC submission, remote client lifecycle and focus handoff. The pre-bind focus check is a hypothesis, not a confirmed root cause. The runtime log was empty at 10B.
- Add sanitized request-stage tracing and dedicated repeated-request / Firefox identity regression tests.
- Qualify microphone rearming, URL navigation, scrolling, approval modes, cancellation and rejection of other windows.
- Verify per-request Extensa routing; publish remaining local adaptations and reconcile installation documentation before release.

The general regression suite is not dedicated acceptance evidence for Firefox voice mode. No production certification is claimed. No Extensa restart or Mini-Kuzai training was performed during Whisper installation.

[Verified service report (09S)](https://github.com/Kusanagi8200/KUZ-DESKTOP/blob/71e87400422aab2a39151a45053c5bc9fcfd56d2/reports/terminal/latest.txt)

[Installation](docs/INSTALLATION.md) | [Roadmap](docs/ROADMAP.md) | [Acceptance tests](tests/README.md)

</details>

<details>
<summary><h4><b><code>SECURITY AND REPORTING</code></b></h4></summary>

The existing inference service stays on loopback behind SSH forwarding. Specialized button requests require a matching local control; approval behavior depends on the configured policy. No raw model coordinates are sent to the input executor by that path. Firefox-only scope and continuous-session safety remain subject to dedicated acceptance tests.

[Security](docs/SECURITY.md) | [GoGit](docs/GOGIT.md) | [Latest report](reports/terminal/latest.txt)

</details>

---

##### **`THE KUZ NETWORK - KUSANAGI8200 - @2027`**
