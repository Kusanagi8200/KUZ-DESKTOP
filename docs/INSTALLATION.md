# INSTALLATION GATES

Checkpoint: **2027-01-01 / 10B / PARTIAL QUALIFICATION**

## VERIFIED ENVIRONMENT

FHC: Linux Mint 21.3, Cinnamon X11, i5-11400H, 12 logical CPUs, 32 GB RAM, RTX 3050 Laptop 4 GiB. FHC2 remains the headless Extensa / Qwen4 inference node. SSH forwarding and earlier text/image inference were qualified.

## DEVELOPMENT AND RUNTIME

- Development branch: develop; application subtree: upstream/opensky; OpenSky v0.9.22.
- Isolated Node.js 22.24.0 runtime, pinned dependency lockfile, separate Electron build and profile.
- X11 handoff source checkpoint 03248892397996d853dd27ddc8616bc93f6660fa published at 05E-R2.
- Firefox and voice adaptations are locally built, not yet published as source.
- Latest voice build: 2170 tests, 2144 passed, 26 skipped, zero failures.
- Launch as the graphical desktop user with X11 and the explicit --kuz-firefox-target application flag. Keep the Electron sandbox enabled.
- Use the qualified native KUZ remote profile and loopback SSH forwarding. See [configuration](../config/README.md).

## LOCAL SPEECH RECOGNITION

Whisper.cpp is installed separately on FHC under /opt/KUZ-DESKTOP/whisper.cpp, pinned to c331e9ca30b539cb5104150cabd654b6d6cd011c. CPU build; multilingual ggml-base.bin (147951465 bytes); six threads; French language. The locally recorded model SHA-256 is 60ed5bc3dd14eea856493d334349b405782ddcaf0028d4b5df4088345fba2efe.

The non-root kuz-desktop-whisper.service is enabled and was active at 09S, with HTTP 200 on 127.0.0.1:8178 and loopback-only listening. Whisper is STT, not an additional reasoning LLM. No changes to Extensa are required.

Read-only checks on FHC:

```bash
systemctl is-active kuz-desktop-whisper.service
systemctl is-enabled kuz-desktop-whisper.service
ss -lnt 'sport = :8178'
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8178/
```

## REMAINING INSTALLATION GATES

First tab opening works by voice and text; subsequent URL navigation fails. Do not treat this development installation as a release. Complete repeated-request qualification, dedicated safety tests, managed tunnel recovery, source publication, reproducible installation and rollback. Preserve existing profiles and builds with verified backups before changes.

[Roadmap](ROADMAP.md) | [Acceptance tests](../tests/README.md) | [09S evidence](https://github.com/Kusanagi8200/KUZ-DESKTOP/blob/71e87400422aab2a39151a45053c5bc9fcfd56d2/reports/terminal/latest.txt)
