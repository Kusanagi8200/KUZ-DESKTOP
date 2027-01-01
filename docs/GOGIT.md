# GOGIT-LITE

## REPORTING CONTRACT

The authorized destination is [reports/terminal/latest.txt](../reports/terminal/latest.txt) in KUZ-DESKTOP only. The wrapper is installed on FHC2 and accepts a report on standard input from a clean, synchronized main checkout.

```bash
/usr/local/bin/gogit-lite < "$REPORT"
```

The FHC administrator can relay the sanitized report over the verified SSH connection to FHC2. The report checkout on FHC2 must be up to date; after a GitHub documentation commit, verify a clean tree and synchronize by fast-forward only before the next publication.

Do not copy SSH keys or allow the graphical application to use the administrator's reporting credentials.

## REPORT CONTENT

- Step identifier, stage, PASS/FAIL, measured test counts and next action.
- Explicit state flags for source modification, commit, push, graphical actions, service restart and training.
- Nonempty report, at most 65536 bytes, subject to the wrapper's verified strict filtering.
- No screenshots, raw terminal logs, credentials, private network addresses or personally identifying data.

GOGIT fetches the latest report from GitHub and evaluates its evidence. It does not authorize unrelated changes or deployments. A PASS applies only to the named gate. Preserve diagnostic details locally for failure analysis.
