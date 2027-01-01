# ARCHITECTURE

## FHC - GRAPHICAL WORKSTATION

- Linux Mint 21.3, x86_64, Cinnamon / X11.
- Three displays, including a rotated display; monitor selection and coordinate conversion must be verified in the final graphical session.
- Electron application, capture, accessibility/control identification, approval and input execution remain local to the logged-in desktop user.
- Local speech transcription is the intended voice path; actual French speech and microphone setup remain unqualified.

## FHC2 - INFERENCE SERVER

- Ubuntu 24.04.5 LTS, headless.
- NVIDIA RTX 5060 Laptop GPU, approximately 8 GiB VRAM.
- Existing KUZ-TENSA / Extensa service serving `qwen4-35b-a3b`, with tested text and image input.
- The inference listener remains bound to loopback. No graphical session, desktop controller or additional model is needed on FHC2.
- VRAM inventory indicated very limited headroom with Extensa loaded; do not launch a second model or training as part of this deployment.

## CONNECTION

FHC uses a verified SSH local forward to the existing FHC2 inference listener. The application connects only to its local loopback endpoint for the specialized KUZ profile. See [configuration](../config/README.md).

The selected native OpenAI-compatible connection and exact qualified model select the adapted LocalVision path. A health check validates model identity and availability; this path does not start or restart the local embedded LLM server and does not have a cloud fallback.

## CONTROL FLOW

1. Capture the selected screen on FHC.
2. Send the image and requested operation to Extensa through the SSH forward.
3. For an explicit named button request, parse a single normalized coordinate proposal.
4. Match the proposal against one unique local accessibility button in the current observation.
5. Resolve a native one-use control reference. Require approval even if general automatic review is disabled.
6. Recheck the target and dispatch through the existing guarded native input path; stop on mismatch, cancellation or stale observation.

This specialized path is qualified with synthetic images and mocked controls. It does not establish reliability for arbitrary applications, multi-step administration, or the real multi-monitor desktop.

## STATE

Checkpoint: 2027-01-01 / KUZ-DESKTOP-04F-D. Source adaptations were validated in the local development tree, not yet published or run in a complete Electron session.
