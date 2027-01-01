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

KUZ-specific development uses a separate local `develop` branch. The imported upstream code is published; the adapted application changes were validated locally at the 04F-D checkpoint and have not yet been committed or pushed.

[Upstream provenance and adaptation](docs/UPSTREAM.md)

</details>

<details>
<summary><h4><b><code>ARCHITECTURE</code></b></h4></summary>

```mermaid
flowchart LR
  U[Operator] --> F[FHC / KUZ-DESKTOP]
  F --> G[X11 desktop / local controls]
  F <-->|SSH tunnel / loopback API| S[FHC2 / Extensa]
  S --> M[Qwen4-35B-A3B]
  G --> A[Local approval and input execution]
```

[Architecture](docs/ARCHITECTURE.md) | [Configuration](config/README.md)

</details>

<details>
<summary><h4><b><code>INSTALLATION AND QUALIFICATION</code></b></h4></summary>

**Checkpoint: 2027-01-01 / KUZ-DESKTOP-04F-D**

| Gate | Result |
| --- | --- |
| FHC / FHC2 inventory, SSH relay | PASS |
| Text and image inference | PASS |
| Specialized coordinate proposal | 12/12 multi-target tests |
| Native guard integration | 9/9 tests |
| Non-regression suite | 294/294 tests |
| Remote provider, native setup, text and vision | 16/16 tests |
| Electron build and graphical installation | PENDING |
| Real desktop actions and French voice | PENDING |

The reports describe development and synthetic or simulated qualification, not an installed or production-certified desktop application.

[Installation](docs/INSTALLATION.md) | [Roadmap](docs/ROADMAP.md) | [Acceptance tests](tests/README.md)

</details>

<details>
<summary><h4><b><code>SECURITY AND REPORTING</code></b></h4></summary>

The existing inference service stays on loopback behind SSH forwarding. Specialized button requests require a matching local control and human approval; no raw model coordinates are sent to the input executor by that path.

[Security](docs/SECURITY.md) | [GoGit](docs/GOGIT.md) | [Latest report](reports/terminal/latest.txt)

</details>

---

##### **`THE KUZ NETWORK - KUSANAGI8200 - @2027`**
