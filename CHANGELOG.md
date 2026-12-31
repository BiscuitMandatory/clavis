# Changelog

All notable changes to Clavis MCP are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- **Licensing (`LicenseRef-Clavis-Sovereign-Dual-1.0`)**: Transitioned Clavis MCP to the Creator's Sovereign & Commercial Dual License v1.0 (`Copyright 2026 BiscuitMandatory. All Rights Reserved.`). Added offline creator-key-pinned RFC 8032 Ed25519 enforcement across non-loopback/WAN gateway/edge/relay exposure, multi-node peer sync/AI delegation, EU/Swedish regulated sector profiles, compliance packs, `gov_harvest_ckan`, and RA-FS/Bokforingslagen archive sealing; added `clavis license status|verify|install|issue`; updated `scripts/export_public_clavis.py` to publish a source-free documentation & GitHub Pages portal (zero `.py` files).

## [1.0.0] - 2026-12-30

### Added

- **GovTech Sovereign Core** (`govtech_core.py`):
  - **Clavis Visibility-Scoped Property Graph (`ClavisPropertyGraph`)** with 3-Way RRF Recall
    (BM25 + PageRank + ACT-R), L0/L1/L2 AST knapsack token packing, and `SessionDeltaCache`
    (`Mcp-Session-Id` `[IN_SESSION]` markers).
  - **Clavis 3-Layer Recursive Unbake (`unbake_text`)** (`Base64`, `Hex`, `URL` percent-encoding
    up to depth 3 within a 64 KiB cap) integrated into `scrub_text_gov_grade` and
    `scrub_obj_gov_grade`.
  - **Clavis RFC 6962 Merkle Ledger (`MerkleTree`)** with `0x00`/`0x01` domain separation and
    logarithmic inclusion proofs in `AuditLedger`.
  - **16-step safe read-only batch pipeline (`execute_safe_batch_pipeline`)** backing
    `batch_context_pack`.
  - **SSRF-hardened CKAN / DCAT-AP open-data harvester (`harvest_ckan_dcat`)** with W3C PROV-O
    SHA-256 provenance and IP-pinned socket validation against DNS-rebinding TOCTOU.
  - **Zero-dependency `SPDX-2.3` AST SBOM generator (`generate_spdx_sbom`)** verifying 100%
    `sys.stdlib_module_names` compliance (`zero_third_party_verified: true`).
  - **Self-healing SQLite WAL wrapper (`SelfHealingWalDb`)** with idempotency, quarantine,
    lowered 1 MiB WAL truncation threshold, and HMAC-signed outbox.
- **20-Language Polyglot Code & Schema Index** (`code_index.py`, `govtech_core.py`):
  - Expanded `LANGUAGE_BY_SUFFIX` and `parse_source` from 11 to 20 languages with bounded
    pure-stdlib structural parsers for `swift`, `php`, `ruby`, `dart`, `shell` (`.sh`/`.bash`/`.zsh`),
    `powershell` (`.ps1`/`.psm1`), `protobuf` (`.proto`), `graphql` (`.graphql`/`.gql`), and
    Terraform/HCL (`hcl`: `.tf`/`.hcl`), feeding both `CodeIndex` and `ClavisPropertyGraph`.
- **23 Native MCP Tools plus First-Class `resources` & `prompts`** (`gateway.py`):
  - Exposed 23 native tools (`list_projects`, `workspace_map`, `recall_project`, `query_symbols`,
    `get_symbol_body`, `find_references`, `project_map`, `query_graph`, `get_node`, `impact_radius`,
    `batch_context_pack`, `add_shared_learning`, `list_learnings`, `scrub_preview`, `cli_run`,
    `cli_result`, `federated_status`, `gov_harvest_ckan`, `sbom_verify`, `ai_engines`, `ai_delegate`,
    `ai_pipeline`, `server_health`), `0.2.x` compatibility aliases (`get_call_graph`,
    `impact_analysis`, `compliance_report`, `adapter_status`, `adapter_call`), and unauthenticated
    `/healthz` + `/readyz` probes.
  - Advertises `tools`, `resources`, and `prompts` in `initialize` capabilities.
  - Added scope-checked (`clavis:read`), firewall-scrubbed, zero-PII audited `resources/list`,
    `resources/templates/list`, `resources/read` (`clavis://status/health`, `clavis://projects`,
    `clavis://memory/lessons`, `clavis://compliance/sbom`, `clavis://project/{project}/map`),
    `prompts/list`, and `prompts/get` (`clavis-onboard-project`, `clavis-blast-radius`,
    `clavis-compliance-audit`).
- **22 Turnkey Local Clients, `clavis connect` & `clavis export-rules`** (`cli.py`, `docs/CONNECTORS.md`):
  - Expanded `clavis init` from 13 to 22 local clients (`roo-code`, `kilo-code`, `continue`,
    `opencode`, `trae`, `kiro`, `amazon-q`, `jetbrains`, `augment` alongside the existing 13)
    with windowless Windows `stdio` launch (`clavis init --windowless` -> `pythonw.exe -u -m clavis_mcp mcp-stdio`).
  - Added `clavis connect` (11 cloud OAuth 2.1, self-hosted, Docker, Cloudflare Tunnel,
    Tailscale Funnel, MCP Inspector, and `curl` recipes) and `clavis export-rules` (`agents-md`,
    `claude-md`, `cursor-mdc`, `copilot-instructions`, `windsurfrules`).
- **Pure-Stdlib RFC 8032 Ed25519 Owner Certificate Verification & Attribution** (`security.py`, `LICENSE`, `NOTICE`, `docs/ARCHITECTURE_CATALOG.md`):
  - Added `ed25519_verify` and `verify_owner_certificate` (`<CLAVIS_HOME>/owner-keys/`) reporting
    sanitized non-secret edition metadata in `clavis status` and `clavis doctor` under
    `LicenseRef-Clavis-Sovereign-Dual-1.0`.
  - Added `NOTICE` attribution and trademark protection for `Clavis MCP` and
    `BiscuitMandatory` across `release_dual_track.py` and `export_public_clavis.py`, plus the
    10-category `docs/ARCHITECTURE_CATALOG.md` and `docs/CONNECTORS.md` handbooks.
- **Client-bound `Mcp-Session-Id` & Streamable HTTP `GET`/`OPTIONS`/`HEAD /mcp`** (`gateway.py`):
  - Enforces constant-time `client_id` binding across `POST /mcp`, `GET /mcp`, `DELETE /mcp`,
    and `POST /mcp/messages` with bounded LRU session tracking (`max 1000`).
  - Supports `GET /mcp` (`Accept: text/event-stream`) SSE streaming, `OPTIONS /mcp` (`204`),
    and `HEAD` probes on `/mcp`, `/healthz`, and `/readyz`.
  - Initializes `AuditLedger` with a persistent 32-byte `client_salt`, rejects forwarding headers
    on `/internal/oauth/*`, and deduplicates named `none`-auth DCR registrations.
- **Dual-PC Memory Sync & Hardened Write-Gate** (`gateway.py`, `memory.py`, `firewall.py`):
  - Added HMAC-SHA256 authenticated `POST /internal/peer/memory-sync` plus non-blocking
    background outbox sync and startup reconciliation.
  - Hardened `check_memory_write_gate` / `classify_learning_write` against PII, retail/grocery
    noise, calendar churn, and Iron Wall protected names; auto-routes valid non-engineering
    business facts into `namespace='business_private'`.
  - Fixed `count_learnings()` with `SELECT COUNT(*)` and added `content_hash` cross-PC dedup.
- **85% Slimmed Property Graph & Non-Destructive MEDIC Healing** (`govtech_core.py`, `autonomic.py`):
  - `ClavisPropertyGraph` stores lightweight node metadata + `body_sha12` with lazy disk reads,
    external-content FTS5 (`content='clavis_graph_nodes'`), ingest-time PageRank, and bulk
    transactions (`migrate_slim_graph()` for existing DBs).
  - `SelfHealingWalDb.checkpoint_wal` lowers truncation threshold to 1 MiB and closes read
    snapshots cleanly; `MedicEngine._heal_sqlite_wal_rebuild` attempts non-destructive FTS5
    rebuild/`REINDEX` before quarantine.
- **Sanitized Pure-Stdlib Edge Modules** (`edge_oauth.py`, `edge_proxy.py`, `edge_worker.py`):
  - Consolidated WAN OAuth edge proxy forwarding over loopback to `:7625` (zero duplicate DB),
    standalone OAuth store, and unified primary/relay worker with `effective_timeout` and
    Iron Wall enforcement (`clavis edge-proxy`, `clavis edge-worker`).
- **4-AI Orchestration Hub** (`ai_hub.py`, `clavis ai <status|ask|route>`, `ai_engines`,
  `ai_delegate`, `ai_pipeline`) routing scrubbed prompts across subscription CLIs (`agy`,
  `claude`, `codex`, `grok`, `copilot`) and HTTPS API engines.
- **Blue/Green Daemon Supervisor & MEDIC Autonomic Self-Healing** (`supervisor.py`,
  `autonomic.py`, `clavis daemon`, `clavis maintain --auto`) with active (`:7625`) and staging
  (`:7626`) health verification, elevated Task Scheduler `RunLevel` support
  (`HighestAvailable` / `LeastPrivilege`) using windowless `pythonw.exe -u`, and `<2s` rollback.
- **Sovereign Diagnostics & Dead-Root Pruning** (`clavis doctor --json`, `clavis index --prune`):
  read-only SQLite WAL & integrity diagnostics, Merkle `audit.jsonl` verification, zero-secret
  `iron_wall.json` / `peer.json` inspection, live `/readyz` probe, windowless client verification,
  and transactional dead/forbidden project pruning across `index.db` and `clavis_graph.db`.
- **Coordinate Profile Tuner & Read-Back Learning Pinning** (`tuner.py`, `clavis tune`).
- **Dual-Track Sovereign Release Builder & Clean-Room Sanitizer** (`scripts/release_dual_track.py`,
  `scripts/release_sanitizer.py`, `scripts/export_public_clavis.py`, `publiccode.yml`, `codemeta.json`).
- **Sovereign v1.0.0 Test Suite** (`tests/test_sovereign_full.py`, `tests/test_masterpiece_regressions.py`)
  discoverable by both `python -m unittest discover -s tests -v` and `python -m pytest -q`.

### Changed

- **Compact Wire & Offline Ed25519 Licensing**: All 23 tools, MCP `resources` & `prompts`, and
  compact wire output (`CLAVIS_COMPACT_WIRE=1` in `compact.py`, including renderers for
  `compliance_report`, `adapter_status`, and `adapter_call`) operate with zero external billing
  daemons under offline RFC 8032 Ed25519 `CLV1.*` verification.
- **Benchmarks** (`benchmarks/latest_results.json`): Self-measured across `src/clavis_mcp/`
  (`25` files, `1,557,121` bytes, `389,235` tokens, `1,415` symbols): `99.88%` recall cut
  (`477.5` mean tokens at `<= 500` budget), `95.59%` containing-file cut on targeted symbol
  lookup (`520.0` mean tokens), and `84.1%` repeat-turn cut with `SessionDeltaCache`
  (`786.33` -> `126.33` follow-up mean tokens).
- **Website & Documentation** (`scripts/export_public_clavis.py`, `site/public/*`, `README.md`,
  `SPEC.md`, `RUNBOOK.md`, `SECURITY.md`, `docs/MIGRATION.md`, `docs/DEPLOY_WINDOWS.md`): Static
  GitHub Pages hosting at `https://biscuitmandatory.github.io/clavis/` with zero paid
  offers/checkouts and synced benchmark figures via `node site/verify.mjs --sync`.

### Fixed

- `verify_owner_certificate()` (`security.py`) preserves up to 64 characters of `license_id` instead
  of truncating at 24 characters (keeping full IDs such as `clv1-owner-2026-sovereign` intact).
- Configured `forbidden_paths` are enforced by memory pinning, the pre-tool guard, and cutover
  target validation, with slash-normalized and prefix-boundary-safe matching.
- Unknown keys in `iron_wall.json` fail closed.
- Stateless MCP connectors omitting `Mcp-Session-Id` receive isolated ephemeral sessions so
  unseen callers never receive `[IN_SESSION]` placeholders.
- `list_learnings` redacts only matching tokens without replacing entire result pages.
- Swedish landline and mobile numbers are scrubbed as `SE_PHONE` across space/hyphen/+46 forms.
- The indexer skips `inactive/` and retired `cloud-relay/` paths, and graph sync skips
  conversation archives.
- CKAN harvest TLS loads the Windows certificate store before HTTPS requests and uses JSON POST
  with GET fallback.
- `Dockerfile` binds `CLAVIS_HOST=0.0.0.0` and probes `/readyz` in `HEALTHCHECK`.

### Removed

- Legacy external billing webhook and standalone licensing modules (replaced by built-in
  pure-stdlib RFC 8032 Ed25519 `CLV1.*` verification in `security.py` under
  `LicenseRef-Clavis-Sovereign-Dual-1.0`).
- Retired standalone desktop-app bridge, legacy relay worker scripts, `inactive/` staging trees,
  and internal-only handoff notes.

## [0.2.1] - 2026-12-19

### Fixed

- Match exact GitHub namespace casing (`io.github.BiscuitMandatory/clavis-mcp`) in `README.md`
  `mcp-name` marker and `server.json` for Official MCP Registry PyPI ownership validation.

## [0.2.0] - 2026-12-19

### Added

- **Polyglot code graph** (`code_index.py`): 11 languages (`ast` for Python; linear-pass
  comment/literal-masked structural parsers for TypeScript, JavaScript, Rust, Go, Java,
  Kotlin, C, C++, C#, and SQL).
- **Compliance & analysis tools**: `get_call_graph`, `impact_analysis`, `compliance_report`.
- **Tamper-evident audit ledger** (`audit.py`): append-only SHA-256 hash-chained `audit.jsonl`
  with salted `cid_*` client digests, cross-process file locking, and GDPR/ISO 27001/EU AI Act
  export (`clavis audit verify`, `clavis audit export`).
- **Cloud Relay client** (`relay_client.py`): pure-stdlib RFC 6455 WebSocket tunnel client with
  TLS+SNI and bidirectional firewall scrubbing (`clavis relay`).
- **Container image**: hardened non-root `Dockerfile` (`USER 65532:65532`).
- **Tests**: `tests/test_audit.py` and `tests/test_relay_client.py`.

### Changed

- **Audit log enabled unconditionally** without gating.

## [0.1.0]

Initial release line: commit `115ad03` followed by `0d743fd`.

### Added

- Initial **Code index** (`code_index.py`), **Shared memory** (`memory.py`), **Firewall**
  (`firewall.py`), **Runner** (`runner.py`), **Gateway** (`gateway.py`), **Federation adapters**
  (`adapters.py`), **Security primitives** (`security.py`), **Benchmark** (`benchmark.py`),
  and governance documents (`SPEC.md`, `RUNBOOK.md`, `SECURITY.md`, `CONTRIBUTING.md`,
  `CODE_OF_CONDUCT.md`, `server.json`).

[Unreleased]: https://github.com/BiscuitMandatory/clavis/compare/v1.0.0...main
[1.0.0]: https://github.com/BiscuitMandatory/clavis/commits/main
[0.2.1]: https://github.com/BiscuitMandatory/clavis/commits/main
[0.2.0]: https://github.com/BiscuitMandatory/clavis/commits/main
