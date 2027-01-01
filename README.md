# KUZ-DESKTOP

![LINUX](https://img.shields.io/badge/LINUX-black?style=for-the-badge) ![OPENSKY](https://img.shields.io/badge/OPENSKY-blue?style=for-the-badge) ![LOCAL_AI](https://img.shields.io/badge/LOCAL_AI-white?style=for-the-badge) ![STATUS](https://img.shields.io/badge/STATUS-QUALIFICATION-grey?style=for-the-badge)

BUILD LOCAL. KEEP CONTROL. OWN THE STACK.

---

<details>
<summary><h4><b><code>OBJECTIVE</code></b></h4></summary>

Voice-assisted Linux desktop control on FHC, with remote local-network AI inference on headless FHC2. Based on [OpenSky](https://github.com/saadkamal/opensky).

</details>

---

<details>
<summary><h4><b><code>ARCHITECTURE</code></b></h4></summary>

```mermaid
flowchart LR
  U[Operator] --> F[FHC / OpenSky]
  F --> D[Desktop / screen / input]
  F <-->|Private API or SSH tunnel| S[FHC2 / inference]
  S --> E[Extensa or llama.cpp]
```

[Architecture](docs/ARCHITECTURE.md)

</details>

---

<details>
<summary><h4><b><code>INSTALLATION AND QUALIFICATION</code></b></h4></summary>

[Installation](docs/INSTALLATION.md) | [Roadmap](docs/ROADMAP.md) | [Tests](tests/README.md)

No deployment validated yet.

</details>

---

<details>
<summary><h4><b><code>SECURITY AND REPORTING</code></b></h4></summary>

[Security](docs/SECURITY.md) | [GoGit](docs/GOGIT.md) | [Latest report](reports/terminal/latest.txt)

</details>

---

**KUZNETWORK KUSANAGI 2026**
