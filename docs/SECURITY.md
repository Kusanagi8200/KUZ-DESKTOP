# SECURITY

- Keep Electron sandbox enabled and launch under the logged-in desktop user. Do not operate the graphical workstation as root.
- Keep the FHC2 inference listener on loopback and use strict SSH host-key verification. Keep SSH private keys with their existing administrator owner; never copy them to the application or desktop account.
- Do not expose the inference listener publicly or permit implicit cloud fallback.
- Screen content and model responses are untrusted data. Only explicitly authorized screen content should be shared with the inference system.
- Enable local control sharing only with operator consent. The specialized explicit named-button route must match one unique local control in the current observation and use its native binding, not execute raw proposed coordinates.
- Require human approval for the specialized route even when the general review setting is less restrictive. The guard checks identity, observation freshness, display binding, cancellation and approval; it may refuse rather than guess.
- Keep approvals for privileged commands, destructive actions, publication and deployment. The mock/synthetic qualification does not replace verification in a real desktop session.
- Do not use the upstream automatic updater for the downstream KUZ-DESKTOP build. Isolate its application identity and preferences before launch.
- Keep live configuration, credentials, private addresses, screenshots and raw diagnostics out of Git. Publish only bounded and sanitized GoGit metrics.
- Do not stop or restart Extensa, allocate another model, or start Mini-Kuzai training/V87 without separate authorization.

Checkpoint 04F-D: no real graphical actions and no inference-service restart in the recorded qualification. Production acceptance remains pending.
