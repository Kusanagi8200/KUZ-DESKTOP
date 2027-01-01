# CONFIGURATION

## QUALIFIED REMOTE PROFILE

The adapted development provider uses the following documented **loopback-only** profile on FHC:

| Setting | Value |
| --- | --- |
| Connection type | OpenAI-compatible API (custom) |
| Base URL | `http://127.0.0.1:18087/v1` |
| Model | `qwen4-35b-a3b` |
| API key | Not needed for the verified local tunnel |

The qualified SSH forward maps this local port to the existing Extensa listener on FHC2. The exact base URL and model select the adapted LocalVision protocol; other custom profiles are not silently redirected.

Verify availability and the model identity before use. Store the actual application configuration locally, outside Git. Do not publish private host addresses, SSH material, credentials or live user preferences.

Local control-name sharing requires operator consent. General review should be configured conservatively, and the specialized named-button path always requires approval.

These values are qualified at development level; Electron configuration and the final graphical session remain to be tested.
