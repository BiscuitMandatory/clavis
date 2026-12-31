# Clavis MCP — Specification

| | |
| --- | --- |
| Applies to | `clavis-mcp` 1.0.0 (Python 3.11+, `LicenseRef-Clavis-Sovereign-Dual-1.0`, zero runtime dependencies) |
| MCP protocol | `2025-06-18` (also negotiates `2025-03-26` and `2024-11-05`) |
| Status | Sovereign `v1.0.0` baseline. Changes to a contract in this document require a matching PR. |

This document describes what the code in `src/clavis_mcp/` implements. Where the code and this
document disagree, treat that as a bug in one of them and open an issue.

## 1. Purpose

AI coding agents waste tokens reading entire files, lose shared lessons across sessions, leak
credentials or personal data into prompts, and run unchecked shell commands. Clavis MCP is a
local-first [Model Context Protocol](https://modelcontextprotocol.io) gateway that addresses
all four problems in one zero-dependency Python process:

- **Token-budgeted recall & property graph** (`code_index.py`, `govtech_core.py`) across 20 languages, with session-scoped `[IN_SESSION]` delta compression.
- **Shared memory** (`memory.py`) with SHA-256 source pinning, staleness detection, write-time hygiene gating, and Dual-PC memory sync.
- **Bidirectional firewall** (`firewall.py`, `govtech_core.py`) with 3-Layer Recursive Unbake, 23 built-in checksum-backed detectors (including ISO 17442 `LEI` and `SE_VAT_NUMBER`), and 3 optional sector detector packs (`statlig`, `juridik`, `foretag`).
- **Iron Wall CLI runner & 4-AI Hub** (`runner.py`, `policy.py`, `ai_hub.py`) with `shell=False`, allow-lists, and disposable Git worktrees.
- **OAuth 2.1 gateway & sanitized edge proxy/worker** (`gateway.py`, `edge_oauth.py`, `edge_proxy.py`, `edge_worker.py`).
- **Tamper-evident RFC 6962 Merkle audit ledger & EU/Sweden compliance engine** (`audit.py`, `compliance.py`, `security.py`) recording zero PII, generating dual `SPDX-2.3` + `CycloneDX 1.6` (VEX/SSVC) SBOMs, enforcing 4 sector profiles and 10 compliance packs, and sealing archive bundles with pure-stdlib RFC 8032 Ed25519 (`ed25519_sign` / `ed25519_public_key`).
- **Autonomic WAL healing, Blue/Green daemon supervisor & profile tuner** (`autonomic.py`, `supervisor.py`, `tuner.py`).

## 2. Design principles

1. **Local-first & Ed25519-licensed.** State lives in one directory (`CLAVIS_HOME`). Local single-workstation loopback/stdio evaluation (`community-eval`) runs without a key; commercial production, non-loopback/WAN gateway/edge/relay exposure, multi-node federation (`commercial-pro`), and EU/Swedish regulated sector compliance packs/profiles/archive sealing (`enterprise-gov`) require a signed RFC 8032 Ed25519 `CLV1.*` license issued by `BiscuitMandatory` (`clavis license status|verify|install|issue`).
2. **Pure standard library.** `dependencies = []` — `src/clavis_mcp/` imports only Python 3.11+ standard library modules, verifiable at runtime via SPDX-2.3 AST audit (`sbom_verify` / `clavis sbom`).
3. **Fail closed.** Unknown routes return `404`, malformed `iron_wall.json` fails closed, invalid input is rejected, and internal errors never leak tracebacks.
4. **Budgets are contracts.** Text-returning recall and batch tools enforce strict `max_tokens` limits (`estimate_tokens(text) = ceil(len(text) / 4)`).
5. **Everything that leaves is scrubbed.** Tool arguments, tool results, CLI job output, and stored learnings pass through recursive gov-grade scrubbing.
6. **Honest sessions.** `Mcp-Session-Id` is bound to `client_id`. Callers omitting `Mcp-Session-Id` get isolated ephemeral sessions and never receive `[IN_SESSION]` placeholders for content they never saw.

## 3. Architecture

```mermaid
flowchart TB
  C["MCP clients"] -- "JSON-RPC 2.0 over stdio, Streamable HTTP (/mcp) or SSE" --> L1
  subgraph core["Clavis MCP process (pure Python stdlib)"]
    L1["Layer 1 · Gateway & Edge<br/>gateway.py, supervisor.py, edge_*.py"]
    L2["Layer 2 · Firewall<br/>firewall.py, govtech_core.py · 3-Layer Unbake"]
    L3["Layer 3 · Code index & Property Graph<br/>code_index.py, govtech_core.py · SQLite WAL + FTS5"]
    L4["Layer 4 · Shared memory<br/>memory.py · hygiene gate, ADRs, FTS5 BM25"]
    L5["Layer 5 · Runner & 4-AI Hub<br/>runner.py, policy.py, ai_hub.py"]
    AU["Merkle Audit Ledger<br/>audit.py · SHA-256 chain + RFC 6962 tree"]
    L1 --> L2
    L2 --> L3
    L2 --> L4
    L2 --> L5
    L1 --> AU
  end
  L3 --> H[("CLAVIS_HOME<br/>single-user ACLs")]
  L4 --> H
  L5 --> H
  AU --> H
  L1 -. "JSON-RPC across a process boundary" .-> A["Optional custom adapters<br/>CLAVIS_ADAPTER_&lt;NAME&gt;_CMD/URL"]
  RC["Relay client<br/>relay_client.py · clavis relay"] -- "loopback HTTP" --> L1
```

### 3.1 Package modules (`src/clavis_mcp/`)

| Module | Responsibility |
| --- | --- |
| `__init__.py` | Package version (`1.0.0`) |
| `__main__.py` | Entry point (`python -m clavis_mcp`) forwarding to `cli.main` |
| `gateway.py` | MCP JSON-RPC dispatcher, stdio/Streamable HTTP/SSE transports, OAuth 2.1 server, `/healthz`, `/readyz`, `/internal/peer/memory-sync`, the 23-tool registry, and first-class MCP `resources` (7 built-in + 3 URI templates) & `prompts` (6 turnkey) |
| `compact.py` | Compact plain-text renderers for MCP tool results (`CLAVIS_COMPACT_WIRE=1` default) |
| `firewall.py` | 23 built-in secret/PII/corporate detectors with checksum validators (`Luhn`, ISO 13616 `mod-97`, ISO 17442 `mod 97-10` `LEI`, `SE_VAT_NUMBER`, `SE_PHONE`), 3 optional sector packs (`statlig`, `juridik`, `foretag`), custom rules, and memory write gate |
| `govtech_core.py` | Clavis Visibility-Scoped Property Graph (`ClavisPropertyGraph`), 3-Way RRF Recall, `SessionDeltaCache`, 3-Layer Unbake (`unbake_text`), RFC 6962 `MerkleTree`, 16-step safe pipeline, IP-pinned SSRF CKAN harvester, `SelfHealingWalDb`, and `SPDX-2.3` SBOM generator |
| `code_index.py` | 20-language AST/structural parser, SQLite WAL + FTS5 index, symbol search, call/reference graph, maps, and `--prune` |
| `memory.py` | Shared engineering and `business_private` learnings, FTS5 BM25 search, SHA-256 pinning, staleness, `content_hash` dedup, and `lessons.md` export |
| `runner.py` | Iron Wall validation, `shell=False` subprocess runner (`CREATE_NO_WINDOW` on Windows), and disposable Git worktrees |
| `policy.py` | Configurable Iron Wall (`iron_wall.json`, `CLAVIS_*`) and federation node policy (`peer.json`) |
| `ai_hub.py` | 4-AI Orchestration Hub across local subscription CLIs (including `agy`) and HTTPS APIs |
| `audit.py` | Tamper-evident canonical SHA-256 hash chain + RFC 6962 Merkle ledger (`audit.jsonl`) with salted client IDs |
| `compliance.py` | EU & Swedish regulatory governance engine (`compliance_policy.json` verifier, 4 profiles, Chinese Wall `active_matter`, `CLAVIS_AIRGAP`, 10 compliance packs, `CycloneDX 1.6` + VEX/SSVC SBOM generator, and Ed25519-sealed RA-FS / Bokföringslagen `archive-bundle` builder) |
| `autonomic.py` | `MedicEngine` non-destructive FTS5/WAL self-healing, bounded circuit breaker, and signed outbox |
| `supervisor.py` | Blue/Green `DaemonSupervisor` managing active (`:7625`) and staging (`:7626`) lifecycle |
| `tuner.py` | Coordinate recall `ProfileTuner` and SHA-256 Read-Back pinning on `lessons.md` |
| `benchmark.py` | Deterministic single-turn and 3-turn `[IN_SESSION]` token benchmark |
| `adapters.py` | Out-of-process JSON-RPC custom adapter boundary (`ADAPTERS = {}` by default) |
| `relay_client.py` | Pure-stdlib RFC 6455 WebSocket tunnel client with TLS+SNI and bidirectional scrubbing |
| `security.py` | Single-user ACLs (`CLAVIS_STRICT_HOME_ACL=1`), atomic writes, salted token hashing, rate limiter, Windows CA cert loading, and pure-stdlib RFC 8032 Ed25519 key derivation, signing, and verification (`ed25519_public_key`, `ed25519_sign`, `ed25519_verify`, `verify_owner_certificate`) |
| `cli.py` | CLI subcommands (`init` across 22 local clients, `connect`, `export-rules`, `doctor`, `serve`, `mcp-stdio`, `index`, `benchmark`, `status`, `relay`, `audit`, `compliance` [`profiles`, `assess`, `pack`, `sbom-cyclonedx`, `archive-bundle`, `verify-policy`], `ai`, `daemon`, `maintain`, `sbom`, `tune`, `oauth`, `edge-proxy`, `edge-worker`) |
| `support.py` | Voluntary support URL helper |
| `edge_oauth.py` | Sanitized standalone OAuth 2.1 token/client store for the WAN edge proxy |
| `edge_proxy.py` | Sanitized WAN OAuth 2.1 reverse proxy forwarding `/mcp*` and `/internal/peer/memory-sync` over loopback to `:7625` |
| `edge_worker.py` | Unified sanitized primary/relay CLI execution worker with `effective_timeout` and Iron Wall enforcement |

Retired legacy desktop-bridge, `licensing.py`, and `billing_webhook.py` modules are absent from `src/clavis_mcp/`.

### 3.2 State directory (`CLAVIS_HOME`)

All state lives under `CLAVIS_HOME` (default `~/.clavis`). Directories use mode `0700` on POSIX
and runtime `*SID` single-user ACLs via `icacls` on Windows (`CLAVIS_STRICT_HOME_ACL=1`).

| Path | Content |
| --- | --- |
| `index.db` | Code index (derived from source code; rebuildable) |
| `clavis_graph.db` | Slimmed property graph (node metadata, aggregated edges, external-content FTS5; reads bodies lazily from disk) |
| `memory.db`, `lessons.md` | Shared learnings (`engineering` + `business_private`) and engineering Markdown mirror |
| `gateway/oauth_state.json`, `gateway/oauth_admin.json` | OAuth 2.1 clients, salted token digests, persistent audit salt, and loopback forwarding admin token |
| `iron_wall.json`, `peer.json`, `firewall_patterns.json` | Optional private Iron Wall rules, Dual-PC peer wiring, and custom firewall regexes |
| `compliance_policy.json` | Optional fail-closed EU/Sweden regulatory governance file (`profile`, `active_matter`, `allowed_matters`, `airgap`, `firewall_packs`, `retention`, `signing`) |
| `jobs/<job_id>.json` | Runner job records with scrubbed output |
| `worktrees/<job_id>/`, `backups/<job_id>.zip` | Git worktrees and pre-`direct` non-Git zip snapshots |
| `audit.jsonl`, `audit.jsonl.lock` | Hash-chained + RFC 6962 Merkle compliance audit ledger and advisory file lock |
| `config/tuned_profile.json` | Optional recall ranking profile written by `clavis tune` |
| `owner-keys/` | Creator RFC 8032 Ed25519 owner verification directory (`clavis_owner_ed25519.pub.hex`, `owner_sovereign.clv1`, and non-secret `OWNER_LICENSE_CERTIFICATE.*` receipts; private signing seed remains solely on the creator's primary workstation) |

See [docs/ARCHITECTURE_CATALOG.md](docs/ARCHITECTURE_CATALOG.md) for the complete 10-category repository file inventory, [docs/CONNECTORS.md](docs/CONNECTORS.md) for all 22 local client configurations and cloud OAuth 2.1 recipes, and [docs/EU_SWEDEN_COMPLIANCE.md](docs/EU_SWEDEN_COMPLIANCE.md), [docs/SECTOR_PLAYBOOKS.md](docs/SECTOR_PLAYBOOKS.md), and [site/public/compliance.html](site/public/compliance.html) for regulatory mappings and operational playbooks.

## 4. Data model

All SQLite stores use `PRAGMA journal_mode=WAL`, `PRAGMA synchronous=NORMAL`, a 30-second busy
timeout, and re-entrant locking. `SelfHealingWalDb` checkpoints WAL files above 1 MiB under lock,
closes read snapshots cleanly, and runs non-destructive FTS5 rebuild / `REINDEX` recovery before
quarantining damaged files.

### 4.1 `index.db` and Slimmed `clavis_graph.db`

`index.db` parses 20 languages: Python (`ast`) plus TypeScript, JavaScript, Rust, Go, Java,
Kotlin, C, C++, C#, SQL, Swift, PHP, Ruby, Dart, Shell, PowerShell, Protobuf, GraphQL, and
Terraform/HCL (single-pass bounded comment/string-masked structural parsers). It skips
dot-directories, `node_modules`, `__pycache__`, `inactive/`, retired `cloud-relay/`, and minified files.

`ClavisPropertyGraph` (`clavis_graph.db`) stores `root_path` in `clavis_graph_projects`, stores
lightweight node metadata + signatures + `body_sha12` (leaving `body = ""` for files on disk and
slicing `[start_line:end_line]` lazily on read), maintains external-content FTS5
(`content='clavis_graph_nodes', content_rowid='rowid'`), computes PageRank once at the end of
`ingest_project()`, tracks access recency in an in-memory LRU cache, and skips conversation
archives (`conversations-base`, `shared-learnings`, `*-conversations`).

**Token estimate.** `estimate_tokens(text) = ceil(len(text) / 4)` across all budgets and benchmarks.

### 4.2 `memory.db`

```sql
CREATE TABLE IF NOT EXISTS learnings(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    uid TEXT NOT NULL UNIQUE,
    kind TEXT NOT NULL,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    project TEXT NOT NULL DEFAULT '',
    tags TEXT NOT NULL DEFAULT '[]',
    author TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'accepted',
    adr_number INTEGER,
    source_file TEXT NOT NULL DEFAULT '',
    source_label TEXT NOT NULL DEFAULT '',
    source_sha256 TEXT NOT NULL DEFAULT '',
    stale INTEGER NOT NULL DEFAULT 0,
    stale_reason TEXT NOT NULL DEFAULT '',
    redactions INTEGER NOT NULL DEFAULT 0,
    namespace TEXT NOT NULL DEFAULT 'engineering',
    content_hash TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);
```

- `kind`: `lesson`, `decision`, `gotcha`, `convention`; `status`: `proposed`, `accepted`, `superseded`, `deprecated`.
- `namespace`: `engineering` (exported to `lessons.md` and searchable via `recall_project`) or `business_private` (isolated from default recall and `lessons.md`).
- **Write-time hygiene gate (`check_memory_write_gate` / `classify_learning_write`):** blocks PII, retail/grocery/nutrition noise, daily salon/calendar churn, Iron Wall protected domains/names, and retired integrations in `engineering`; automatically routes valid non-PII business/compliance facts without code context into `namespace='business_private'`.
- **Search & Dedup:** `learnings_fts` BM25 search with `LIKE` fallback, `SELECT COUNT(*)` exact pagination counts, `content_hash` cross-PC deduplication, Jaccard >= 0.80 near-duplicate collapse, and SHA-256 source-file staleness detection.
- **Dual-PC sync:** `POST /internal/peer/memory-sync` accepts HMAC-SHA256 authenticated sync envelopes (and loopback edge-proxy forwarded requests) to reconcile learnings idempotently across peers.

## 5. MCP surface

### 5.1 Protocol & Wire Format

JSON-RPC 2.0 supporting `initialize`, `ping`, `tools/list`, `tools/call`, batches, and
notifications (`202` empty body). Error codes: `-32700` Parse error, `-32600` Invalid request,
`-32601` Method not found, `-32602` Invalid params / unknown tool / missing scope, `-32603`
Internal error, `-32001` Unknown `Mcp-Session-Id` (HTTP `404`).

Under the production wire default (`CLAVIS_COMPACT_WIRE=1`), `tools/call` emits compact plain
text in `content[0].text` (`compact.py`, covering all 23 native tools plus `compliance_report`,
`adapter_status`, and `adapter_call`) and omits duplicate `structuredContent`. Setting
`CLAVIS_COMPACT_WIRE=0` restores `structuredContent` on the wire.

### 5.2 HTTP & stdio Transports

| Transport | Endpoint | Authentication | Notes |
| --- | --- | --- | --- |
| stdio | process stdin/stdout | local trust (all scopes) | newline-delimited JSON |
| Streamable HTTP | `POST /mcp`, `GET /mcp` (`Accept: text/event-stream`), `DELETE /mcp`, `OPTIONS /mcp`, `HEAD /mcp` | OAuth 2.1 Bearer or loopback `admin_token` | `Mcp-Session-Id` bound to `client_id` in bounded LRU (`max 1000`); missing `Mcp-Session-Id` gets an isolated ephemeral session (`stateless=True`) |
| Legacy HTTP+SSE | `GET /mcp/sse`, `POST /mcp/messages?session_id=...` | OAuth 2.1 Bearer or loopback `admin_token` | `session_id` bound to `client_id`; 15-second keep-alive comments |
| Health probes | `GET /healthz`, `HEAD /healthz`, `GET /readyz`, `HEAD /readyz` | unauthenticated | `/healthz` returns `200`; `/readyz` checks SQLite WAL + audit chain (`200` / `503`) |
| Peer sync | `POST /internal/peer/memory-sync` | peer HMAC + Bearer or loopback `admin_token` | Idempotent Dual-PC `memory.db` sync |

### 5.3 Tools (23 Native + Legacy Aliases)

| Tool | Scope | Summary |
| --- | --- | --- |
| `list_projects` | `clavis:read` | List indexed projects with file and symbol counts |
| `workspace_map` | `clavis:read` | Token-budgeted cross-project file outline |
| `recall_project` | `clavis:read` | 3-Way RRF + L0/L1/L2 knapsack + `[IN_SESSION]` delta recall with `max_visibility` scoping |
| `query_symbols` | `clavis:read` | Hybrid BM25 symbol search across 20 languages |
| `get_symbol_body` | `clavis:read` | Bounded single-symbol source body, deduplicated only per real `Mcp-Session-Id` |
| `find_references` | `clavis:read` | Definitions, call/import/inherit/ref sites and callees |
| `project_map` | `clavis:read` | Token-budgeted outline of files and top-level symbols |
| `query_graph` | `clavis:read` | Query `ClavisPropertyGraph` nodes and aggregated edges |
| `get_node` | `clavis:read` | Fetch node and direct edges (`m:`, `c:`, `s:` short ids supported) |
| `impact_radius` | `clavis:read` | Reverse-BFS blast radius (1–6 hops) |
| `batch_context_pack` | `clavis:read` | Bounded 16-step read-only pipeline in one round-trip |
| `list_learnings` | `clavis:read` | Paginated shared learnings and ADRs (`limit` 1–50, `offset`) |
| `scrub_preview` | `clavis:read` | Preview 3-Layer Recursive Unbake and 23-detector (+ sector pack) scrubbing |
| `federated_status` | `clavis:read` | Index, memory, and out-of-process adapter status (`target_pc` aware) |
| `gov_harvest_ckan` | `clavis:read` | IP-pinned SSRF-hardened HTTPS CKAN / DCAT-AP harvest with W3C PROV-O |
| `sbom_verify` | `clavis:read` | AST-verified `SPDX-2.3` zero-dependency SBOM |
| `ai_engines` | `clavis:read` | Detected local AI CLIs and API engines |
| `server_health` | `clavis:read` | SQLite WAL integrity, Merkle audit status, and readiness report |
| `add_shared_learning` | `clavis:write` | Scrub, gate, route namespace, pin SHA-256, and store learning/ADR |
| `cli_run` | `clavis:run` | Run allow-listed `shell=False` command (`auto`, `read_only`, `worktree`, `direct`) |
| `cli_result` | `clavis:run` | Fetch job output or `apply` / `discard` worktree |
| `ai_delegate` | `clavis:run` | Delegate scrubbed prompt to an AI CLI or API engine |
| `ai_pipeline` | `clavis:run` | Bounded 16-step multi-engine delegation pipeline |

Legacy `0.2.x` tools (`get_call_graph`, `impact_analysis`, `compliance_report`, `adapter_status`, `adapter_call`) remain callable with dedicated compact renderers.
Default HTTP OAuth grants `clavis:read clavis:write` (19 tools); `clavis:run` requires explicit request and PIN/`clavis oauth approve` approval (all 23 tools).

### 5.4 MCP Resources & Prompts (`clavis:read`)

`initialize` advertises `capabilities` for `tools` (`listChanged: False`), `resources` (`subscribe: False`, `listChanged: False`), and `prompts` (`listChanged: False`). All resource and prompt handlers require `clavis:read`, scrub outbound text via `Firewall.scrub`, and append zero-PII audit events:

- **`resources/list` & `resources/read` (7 built-in resources)**: `clavis://status/health` (`application/json`), `clavis://projects` (`application/json`), `clavis://memory/lessons` (`text/markdown`), `clavis://compliance/sbom` (`application/spdx+json`), `clavis://compliance/sbom-cyclonedx` (`application/vnd.cyclonedx+json`), `clavis://compliance/profiles` (`application/json`), and `clavis://compliance/posture` (`application/json`).
- **`resources/templates/list` & `resources/read` (3 URI templates)**: `clavis://project/{project}/map` (`text/plain`), `clavis://compliance/profile/{profile_id}` (`application/json`), and `clavis://compliance/pack/{pack_type}` (`application/json`).
- **`prompts/list` & `prompts/get` (6 turnkey prompts)**: `clavis-onboard-project` (`project?`), `clavis-blast-radius` (`symbol`, `project?`), `clavis-compliance-audit` (`since?`), `clavis-swedish-public-sector-review` (`profile?`, `since?`), `clavis-legal-matter-review` (`matter`, `query?`), and `clavis-incident-72h-readiness` (`since`, `framework?`).

## 6. OAuth 2.1 authorization

The gateway acts as both authorization server and protected resource:

- `GET /.well-known/oauth-protected-resource` (RFC 9728) & `GET /.well-known/oauth-authorization-server` (RFC 8414), `service_documentation: https://biscuitmandatory.github.io/clavis/`.
- `POST /register` (RFC 7591 DCR; deduplicates named `none`-auth clients on `(client_name, redirect_uris)` and evicts tokenless oldest clients at capacity).
- `GET /authorize` & `POST /authorize` (mandatory PKCE `S256`, terminal PIN consent or `clavis oauth approve`; `/internal/oauth/*` rejects forwarded proxy headers).
- `POST /token` (`authorization_code` & rotating `refresh_token`; replay revokes token family) & `POST /revoke` (RFC 7009).
- Tokens (`clavis_at_...`, `clavis_rt_...`) are persisted solely as salted SHA-256 digests.

## 7. Firewall & 3-Layer Unbake

`Firewall.scrub(text)` and `scrub_text_gov_grade(text)` run 23 built-in detectors (12 credentials,
6 financial & corporate identifiers with Luhn, ISO 13616 `mod-97` IBAN, ISO 17442 `mod 97-10` `LEI`,
and `SE_VAT_NUMBER`, plus 5 personal identifiers including `SE_PHONE` Swedish mobile/landline),
optional sector detector packs (`statlig`, `juridik`, `foretag` via `CLAVIS_FIREWALL_PACKS` or
`compliance_policy.json`), and `unbake_text` recursively decoding Base64, Hex, and URL percent-encoding
up to depth 3 within a 64 KiB cap (`[REDACTED:ENCODED_<KIND>]`). Custom regexes load from
`CLAVIS_FIREWALL_PATTERNS` or `<CLAVIS_HOME>/firewall_patterns.json`.

## 8. Security, Iron Wall, Audit & Edge Architecture

### 8.1 Iron Wall (`runner.py`, `policy.py`)

Every `cli_run`, `edge_worker`, and pre-tool hook enforces: `shell=False`, allow-listed commands,
zero path traversal/UNC/system/secret paths (`.env`, `*.pem`, `*.key`, `.ssh`, `.aws`, etc.),
configurable `iron_wall.json` (`forbidden_paths`, `protected_names`, `protected_ports`, `stale_markers`),
destructive-prompt rejection, `CREATE_NO_WINDOW` (`0x08000000`) on Windows, and stripped `CLAVIS_*`
env vars.

### 8.2 RFC 6962 Binary Merkle Audit Ledger (`audit.py`)

`audit.jsonl` maintains an append-only canonical JSON SHA-256 chain plus a domain-separated
RFC 6962 binary Merkle tree (`0x00` leaf prefix, `0x01` internal node prefix), initialized by
`Gateway` with a persistent 32-byte `client_salt` (`cid_<16 hex>`). Supports `prove_inclusion(seq)`,
`verify_inclusion(bundle)`, and GDPR / ISO 27001 / EU AI Act Markdown/JSON compliance reports.

### 8.3 Sanitized Edge Proxy & Worker (`edge_oauth.py`, `edge_proxy.py`, `edge_worker.py`)

- `edge_oauth.py`: pure-stdlib OAuth 2.1 state compatible with `oauth-state.json`, token TTLs, DCR deduplication, and scope preservation.
- `edge_proxy.py`: WAN OAuth reverse proxy forwarding `/mcp*` and `/internal/peer/memory-sync` over loopback to `127.0.0.1:7625` using `oauth_admin.json` + `X-Clavis-Client-Id` + `X-Clavis-Forwarded-Scopes`, injecting policy marker headers on `initialize`, returning `200 {"ok": false, "status": "idle"}` on idle `/internal/oauth-approve`, and routing `/internal/clavis-peer/<node>/mcp` cleanly.
- `edge_worker.py`: unified `--role primary|relay` worker enforcing `MAX_WAIT_SECONDS = 120`, `effective_timeout`, telemetry opt-out env vars, `policy.py` Iron Wall, and `CREATE_NO_WINDOW`, with zero raw `cli_argv` backdoors.

### 8.4 Relay client (`relay_client.py`)

Pure-stdlib RFC 6455 WebSocket tunnel (`MAX_FRAME_CHARS = 1_500_000`, `MAX_RELAY_BYTES = 1_048_576`,
non-retryable close codes `4001`/`4003`, `CLAVIS_RELAY_TOKEN`, `make_loopback_forwarder` preserving
subpaths and `DELETE`).

### 8.5 Container image (`Dockerfile`, `.dockerignore`)

Builds from `python:3.12-slim` with zero third-party packages, `USER 65532:65532`, `CLAVIS_HOST=0.0.0.0`,
`CLAVIS_PORT=7625`, `CLAVIS_HOME=/var/lib/clavis` (`0700`), and `HEALTHCHECK` probing `/readyz`.

### 8.6 EU & Sweden Compliance Engine & RFC 8032 Ed25519 Sealing (`compliance.py`, `security.py`)

- `compliance.py` implements 4 governance profiles (`statlig_myndighet`, `juridik_advokat`, `foretag_enterprise`, `sakerhetsskydd_airgap`), fail-closed `<CLAVIS_HOME>/compliance_policy.json` verification, Chinese Wall `active_matter` (`CLAVIS_ACTIVE_MATTER`) partitioning, `CLAVIS_AIRGAP` offline enforcement, 10 zero-PII evidence packs (`ropa_gdpr_art30`, `dpia_gdpr_art35`, `fria_ai_act_art27`, `ai_act_conformity`, `osl_esam_sovereignty`, `nis2_cra_cyber`, `advokat_matter_isolation`, `bfl_arkiv_rafs`, `lou_procurement`, `gdpr_art15_17_subject`), AST-verified `CycloneDX 1.6` + VEX/SSVC SBOM generation, and RA-FS / Bokföringslagen `archive-bundle` assembly (`clavis compliance`).
- `security.py` implements pure-stdlib deterministic RFC 8032 Ed25519 key derivation (`ed25519_public_key`), signing (`ed25519_sign`), and verification (`ed25519_verify`) used to seal compliance packs, SBOMs, and archival bundles offline.
- `sakerhetsskydd_airgap` (`CLAVIS_AIRGAP=1`) enforces application-layer offline isolation only and never substitutes for accredited physical air-gapping, signals protection (RÖS/TEMPEST), or MUST-approved cryptography required by Säkerhetsskyddslagen (`2018:585`).

## 9. Optional custom adapters

`ADAPTERS = {}` by default. User-configured external MCP servers (`CLAVIS_ADAPTER_<NAME>_CMD` or
`_URL`) communicate strictly out-of-process over JSON-RPC 2.0 when `CLAVIS_ENABLE_EXTERNAL_ADAPTERS` permits.

## 10. Configuration

See [`.env.example`](.env.example). Core variables: `CLAVIS_HOME`, `CLAVIS_STRICT_HOME_ACL` (`1`),
`CLAVIS_HOST` (`127.0.0.1`), `CLAVIS_PORT` (`7625`), `CLAVIS_PUBLIC_URL`, `CLAVIS_COMPACT_WIRE` (`1`),
`CLAVIS_PIN`, `CLAVIS_ALLOWED_ORIGINS`, `CLAVIS_FIREWALL_PACKS`, `CLAVIS_FIREWALL_PATTERNS`,
`CLAVIS_COMPLIANCE_PROFILE`, `CLAVIS_ACTIVE_MATTER`, `CLAVIS_AIRGAP`, `CLAVIS_ALLOWED_COMMANDS`,
`CLAVIS_FORBIDDEN_PATHS`, `CLAVIS_PROTECTED_NAMES`, `CLAVIS_PROTECTED_PORTS`, `CLAVIS_STALE_MARKERS`,
`CLAVIS_LOCAL_PC`, `CLAVIS_PEER_NAMES`, `CLAVIS_PEER_BEARER_TOKEN`, `CLAVIS_FORBIDDEN_PROMPT_PATTERNS`,
`CLAVIS_ADAPTER_<NAME>_CMD/_URL/_TOKEN`.

## 11. Known limits

- Clavis is not a kernel sandbox; `clavis:run` runs allow-listed commands with user privileges.
- Structural parsers for non-Python languages are heuristic (skipping lines > 2,000 / 4,000 chars).
- Token budgets use `ceil(len(text) / 4)` rather than a vendor-specific BPE tokenizer.
- In-memory rate limits and active MCP session channels clear on restart.
