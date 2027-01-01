# UPSTREAM AND FORK PROVENANCE

## IMPORT

| Item | Value |
| --- | --- |
| Upstream | [saadkamal/opensky](https://github.com/saadkamal/opensky) |
| Baseline | [v0.9.22](https://github.com/saadkamal/opensky/tree/73c2d1f154dba102e08976300aff4f259f5221ff) |
| Pinned upstream commit | `73c2d1f154dba102e08976300aff4f259f5221ff` |
| Import commit | [beebe341](https://github.com/Kusanagi8200/KUZ-DESKTOP/commit/beebe341a1aeb0582ada99a8dcb9c23b2d8d8b19) |
| Import method | Git subtree, retaining upstream history |
| Source location | [upstream/opensky](../upstream/opensky) |
| License | [MIT, upstream copyright and notice preserved](../upstream/opensky/LICENSE) |

KUZ-DESKTOP is a downstream project with a preserved upstream subtree, not a claim that the original software was authored by THE KUZ NETWORK. OpenSky attribution and its license must remain in redistributed copies.

## DOWNSTREAM ADAPTATIONS

At the 04F-D checkpoint the following changes exist in the FHC local `develop` working tree. They are **not yet committed or published**, so these paths describe local development, not new files already present on remote main.

| Component | Purpose |
| --- | --- |
| `app/kuz-click-proposal.js` | Specialized single-click schema, strict coordinate parsing and explicit named-button intent |
| `app/local-vision.js` | Remote-model-specific explicit-button path |
| `app/zoom.js` | Delegation through the current one-use view binding |
| `app/controls/guard.js` | Unique local target matching and mandatory approval for the specialized path |
| `app/kuz-remote.js` | Exact loopback/model selection, health check, no local server restart |
| `app/main.js` | Adapted provider selection and one-step guard mode |
| `test/kuz-*.test.js` | Focused schema, guard and remote-provider tests |

## BRANCHING

- `main`: imported baseline, project documentation and authorized GoGit reports.
- Local `develop`: downstream adaptation and qualification; preserve validated changes in a reviewed commit before packaging.
- Do not overwrite or force-push upstream or main history.
- Future upstream updates must be deliberate, reviewed subtree updates; rerun compatibility and control tests before merging.

## NEXT RELEASE WORK

Give the downstream Electron application a distinct identity and data directory, disable upstream automatic update paths, build from the qualified code, and test the actual workstation session before declaring a release.
