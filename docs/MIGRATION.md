# Migration notes for Clavis MCP v1.0.0

Bot profiles and operator runbooks should align with the `v1.0.0` Sovereign & Commercial Dual License (`LicenseRef-Clavis-Sovereign-Dual-1.0`) compact
redesign. All 23 native tool names remain unchanged. Under the production wire
default (`CLAVIS_COMPACT_WIRE=1`), MCP wire responses emit compact plain text in
`content[0].text` and omit duplicate `structuredContent` (set
`CLAVIS_COMPACT_WIRE=0` or call `ClavisTools.call(..., compact_wire=False)` if a
client requires `structuredContent`).

## Response shape

- Read `content[0].text` for the model-facing answer (compact plain text, never a raw JSON dump).
- Set `CLAVIS_COMPACT_WIRE=0` only when a programmatic client needs `structuredContent` on the MCP wire.
- Errors still set `isError: true` and put the reason in `content[0].text`.
- `batch_context_pack` returns each step once under `results`. Legacy duplicate
  `outputs` and `final` copies are gone.
- `ai_pipeline` fails with `isError: true` when an engine is unknown or a step
  returns `ok: false`.

## Tool signatures

| Tool | Arguments | Result text |
| --- | --- | --- |
| `list_projects` | none | `# projects N` then `name files symbols` |
| `workspace_map` | `project?`, `max_tokens=1500` | token-budgeted outline |
| `recall_project` | `query` or `question`, `project` or `repo`, `max_tokens=800`, `max_visibility` | `# recall ...` plus `[mem]` / `[code]` lines |
| `query_symbols` | `query`, `project?`, `kind?`, `language?`, `limit=20` | one symbol per line |
| `get_symbol_body` | `name`, `project?`, `path?`, `max_tokens=2000` | header plus body, or `[IN_SESSION]` |
| `find_references` | `name`, `project?`, `limit=50` | defs and refs with snippets |
| `project_map` | `project?`, `max_tokens=1500` | file outline |
| `query_graph` | `query`, `project?`, `max_visibility`, `limit=20` | nodes and a short edge list |
| `get_node` | `identifier` or `name`, `project?`, `max_visibility` | one node; accepts `m:`, `c:` and `s:` ids from recall |
| `impact_radius` | `targets?`, `symbol?`, `paths?`, `project?`, `max_hops=3`, `max_visibility` | hop-ranked impacted symbols |
| `batch_context_pack` | `steps` or `queries`, `project?`, `max_tokens=1200` | one section per step |
| `list_learnings` | `project?`, `kind?`, `query?`, `tag?`, `namespace`, `include_stale`, `detailed`, `limit=10` (max 50), `offset=0` | paginated `m:id` lines |
| `scrub_preview` | `text` | scrubbed text and detector counts |
| `add_shared_learning` | `text` or `content`, plus optional metadata | `# stored m:id ...` |
| `cli_run` | `argv`, `cwd?`, `project?`, `mode`, `prompt?`, `prompt_via`, `timeout_s?`, `wait_s=0`, `target_pc` | job header plus stdout once |
| `cli_result` | `job_id`, `wait_s=0`, `worktree`, `target_pc` | job header plus stdout once |
| `federated_status` | `probe`, `response_format`, `target_pc` | index and memory counts plus sanitized `edition` / `owner_verified` / `license` metadata |
| `gov_harvest_ckan` | `endpoint_url` or `url`, `query?`, `rows=5` | dataset titles |
| `sbom_verify` | `target?`, `project?` | SPDX-2.3 summary |
| `ai_engines` | `task_type?`, `effort?`, `response_format`, `target_pc` | engine availability lines |
| `ai_delegate` | `engine`, `prompt`, plus optional routing fields | engine output or an error |
| `ai_pipeline` | `steps`, `target_pc` | one section per step, or an error |
| `server_health` | none | one readiness line |

Legacy aliases `get_call_graph`, `impact_analysis`, `compliance_report`,
`adapter_status`, and `adapter_call` remain callable.

## MCP `resources` & `prompts`

Alongside the 23 native tools, `initialize` advertises first-class MCP `resources`
and `prompts` (all requiring `clavis:read`, firewall-scrubbed, and audit-logged):

- **Resources (`resources/list`, `resources/templates/list`, `resources/read`)**:
  - `clavis://status/health` (`application/json`) — SQLite WAL, Merkle ledger, and readiness report
  - `clavis://projects` (`application/json`) — active indexed projects with file and symbol counts
  - `clavis://memory/lessons` (`text/markdown`) — shared engineering learnings and ADRs
  - `clavis://compliance/sbom` (`application/spdx+json`) — live AST `SPDX-2.3` SBOM
  - `clavis://project/{project}/map` (`text/plain`) — token-budgeted project map template
- **Prompts (`prompts/list`, `prompts/get`)**:
  - `clavis-onboard-project` (`project?`) — token-minimal onboarding sequence
  - `clavis-blast-radius` (`symbol`, `project?`) — reverse-BFS impact check before edits
  - `clavis-compliance-audit` (`since?`) — health, SBOM, and Merkle ledger verification

## Behaviour changes

- **20-language indexing**: `code_index.py` and `ClavisPropertyGraph` index 20
  languages (`python`, `typescript`, `javascript`, `rust`, `go`, `java`, `kotlin`,
  `c`, `cpp`, `csharp`, `sql`, `swift`, `php`, `ruby`, `dart`, `shell`,
  `powershell`, `protobuf`, `graphql`, `hcl`). Re-index existing repositories to
  pick up the 9 newly added languages and run `clavis index --prune` to clean up
  missing or Iron Wall-forbidden project roots from both `index.db` and
  `clavis_graph.db`.
- Recall searches shared engineering learnings and active code. Conversation
  archives are excluded.
- A recall hit must contain at least one query keyword. Near-duplicate
  learnings are collapsed. Hits that mention configured stale markers are dropped.
- If a connector omits `Mcp-Session-Id`, the gateway issues a fresh session for
  that request and returns it in the response header. `[IN_SESSION]` markers
  appear only when the client later echoes that header. Callers that never saw
  the content always receive fresh content.
- Private paths, hostnames, ports, and peer names are no longer hardcoded.
  Defaults protect Clavis ports `7625`/`7626`, `pagefile.sys`, secret stores,
  and OS directories. Restore a previous private deployment with:

```text
CLAVIS_FORBIDDEN_PATHS=<protected-directory>
CLAVIS_PROTECTED_NAMES=<protected-name>,<protected-domain>
CLAVIS_PROTECTED_PORTS=<extra-ports>
CLAVIS_LOCAL_PC=<local-node-name>
```

  Keep the existing `<CLAVIS_HOME>/peer.json`. Federation node names come from
  that file or from `CLAVIS_PEER_NAMES`, not from the OS username.
  Copy [`iron_wall.example.json`](iron_wall.example.json) to
  `<CLAVIS_HOME>/iron_wall.json` and put the deployment's private paths, names,
  ports, and stale markers there. Unknown keys in `iron_wall.json` fail closed.
  Do not commit that private file.
- Swedish mobile numbers and landlines, including Stockholm `08` and `+46 8`,
  are redacted as `[REDACTED:SE_PHONE]` when written with spaces or hyphens.
- `list_learnings` redacts only the matching token. One encoded hit no longer
  replaces the whole page of results.
- Recall and the indexer skip retired `cloud-relay/` and `inactive/` paths.
- HTTP `tools/list` is scope-filtered. The default OAuth grant is
  `clavis:read clavis:write`, which exposes 19 of the 23 native tools plus
  `resources` and `prompts`. `cli_run`, `cli_result`, `ai_delegate`, and
  `ai_pipeline` need `clavis:run`. A connector obtains that scope by requesting
  `clavis:read clavis:write clavis:run` on `/authorize` and having the owner
  approve it with the PIN or `clavis oauth approve <target>`. stdio still grants
  all three scopes.
- `gov_harvest_ckan` calls CKAN Action endpoints with JSON POST and falls back
  to GET. TLS verification stays on, and the Windows trust store is loaded
  before the first harvest.
- Legacy licensing and billing commands are removed. Every tool, resource, and
  local evaluation runs under `community-eval` while commercial/WAN/federation and regulated EU/Swedish compliance packs require a signed Ed25519 `CLV1.*` license (`clavis license install <file>`), while
  optional Ed25519 owner certificates in `<CLAVIS_HOME>/owner-keys/` report
  sanitized metadata (`license_id` up to 64 chars) in `clavis status` and
  `clavis doctor`.
- Gemini delegation continues to use engine `agy`.

## CLI & Connectors

- `clavis init` remains an explicit write command and is never run automatically by
  the server. It supports **22 local AI clients** (`claude-code`, `claude-desktop`,
  `codex`, `grok`, `grokbot`, `grokbuild`, `cursor`, `vscode`, `windsurf`,
  `copilot`, `antigravity`, `zed`, `cline`, `roo-code`, `kilo-code`, `continue`,
  `opencode`, `trae`, `kiro`, `amazon-q`, `jetbrains`, `augment`; use
  `--windowless` on Windows for `pythonw.exe -u`).
- `clavis connect` generates Streamable HTTP, SSE, OAuth 2.1 discovery, and
  tunnel recipes (`chatgpt`, `claude-web`, `grok-web`, `muse`, `open-webui`,
  `librechat`, `docker`, `cloudflare-tunnel`, `tailscale-funnel`, `mcp-inspector`,
  `rest-curl`). See [CONNECTORS.md](CONNECTORS.md).
- `clavis export-rules` emits token-minimal workspace instructions for
  `agents-md`, `claude-md`, `cursor-mdc`, `copilot-instructions`, and
  `windsurfrules`.
- `clavis index --prune` removes missing and Iron Wall-forbidden project roots
  from `index.db` and `clavis_graph.db`, and `clavis index <dir>` indexes all 20
  languages.
- Default CLI inspection commands are `clavis doctor --json`, `clavis status --json`,
  `clavis sbom`, and `clavis audit verify|export`.
