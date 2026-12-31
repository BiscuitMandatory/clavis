# Deploy and rollback on Windows

This guide covers safe deployment, 20-language re-indexing, windowless client
rollout, and rollback on a Windows host running the Clavis MCP gateway. Never
deploy directly from an unreviewed branch. Keep unrelated services, Iron Wall
forbidden directories, and system files such as `pagefile.sys` untouched.

Replace placeholder paths such as `<install-dir>` and `<staging-home>` with the
local paths used on that host.

## Before any change

1. Record the running commit and confirm the live gateway responds:

```powershell
git -C <install-dir> rev-parse HEAD
Invoke-RestMethod -Uri "http://127.0.0.1:7625/readyz"
```

2. Stop only the Clavis gateway process or scheduled task. Leave unrelated services running.
3. Back up the current install tree and `<CLAVIS_HOME>` state:

```powershell
$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$backup = "<install-dir>-backup-$stamp"
New-Item -ItemType Directory -Path $backup | Out-Null
Copy-Item -Recurse "<install-dir>" "$backup\clavis-mcp"
if (Test-Path "$env:USERPROFILE\.clavis") {
  Copy-Item -Recurse "$env:USERPROFILE\.clavis" "$backup\dot-clavis"
}
```

Keep that backup until the new build has passed staging and live checks.

## Staging Deploy & Verification

1. Clone or fetch the reviewed `main` commit or `v1.0.0` tag into an isolated
   staging directory, not over the live tree:

```powershell
git clone --branch main https://github.com/BiscuitMandatory/clavis.git <staging-dir>
```

2. Start the staging gateway on port `7626` (never on live port `7625`) using
   windowless `pythonw.exe -u` and an isolated `CLAVIS_HOME`:

```powershell
$env:CLAVIS_HOME = "<staging-home>"
Start-Process -FilePath "pythonw.exe" -ArgumentList @("-u", "-m", "clavis_mcp", "serve", "--host", "127.0.0.1", "--port", "7626") -WindowStyle Hidden
```

3. Verify `/healthz` and `/readyz` on `http://127.0.0.1:7626`:

```powershell
Invoke-RestMethod -Uri "http://127.0.0.1:7626/healthz"
Invoke-RestMethod -Uri "http://127.0.0.1:7626/readyz"
```

4. Only after staging is healthy, stop the live gateway, fast-forward or replace
   the install tree, and proceed with index maintenance and client rollout.

## Re-Indexing (`20` Languages), Client Rollout (`22` Clients) & Cutover

1. Prune stale or Iron Wall-forbidden project roots across `index.db` and
   `clavis_graph.db`, then re-index active projects so all **20 languages**
   (including `.swift`, `.php`, `.rb`, `.dart`, `.sh`, `.ps1`, `.proto`, `.graphql`,
   and `.tf`/`.hcl`) are indexed cleanly:

```powershell
clavis index --prune --json
clavis index <project-dir> --name <project-name>
clavis tune <install-dir>\src\clavis_mcp
```

2. Roll out windowless `pythonw.exe -u` stdio configs across detected local AI
   clients (**22** supported clients) and optionally generate cloud connector
   recipes or agent rules:

```powershell
clavis init --windowless --json
clavis connect --public-url https://clavis.example.org
clavis export-rules --target agents-md --out AGENTS.md
```

3. Start the live gateway again with `pythonw.exe -u` (zero visible console
   windows; `clavis daemon install --apply-os --run-level HighestAvailable`
   configures elevated Task Scheduler XML using `pythonw.exe -u`).
4. Confirm live readiness and full MCP surface after cutover:
   - `clavis doctor --json` and `clavis status --json` report `ok: true` and `0`
     non-windowless stdio clients.
   - `http://127.0.0.1:7625/healthz` and `/readyz` return HTTP `200`, and
     unauthenticated `/mcp` requests still fail closed with HTTP `401`.
   - Authenticated MCP checks pass for `tools/list` (`23` native tools),
     `resources/list`, `prompts/list`, and `recall_project`.

If this host previously relied on hardcoded private paths, ports, or peer names,
set the matching `CLAVIS_*` environment variables or `<CLAVIS_HOME>\iron_wall.json`
and `<CLAVIS_HOME>\peer.json` before starting the new build. See
[MIGRATION.md](MIGRATION.md) and [CONNECTORS.md](CONNECTORS.md).

`scripts/cutover_to_clavis_super.py` stays dry-run unless both `--execute` and
`--target-dir` are passed. It refuses the live gateway port (`7625`) and any
configured protected port.

## Rollback

1. Stop the new gateway (or run `clavis daemon rollback`).
2. Restore the backup install tree and, if state changed, the `.clavis` copy.
3. Start the previous gateway with the same windowless `pythonw.exe -u` command
   used before the change.
4. Confirm `http://127.0.0.1:7625/readyz` returns HTTP `200` and that the
   recorded previous commit is checked out (`git -C <install-dir> rev-parse HEAD`).
