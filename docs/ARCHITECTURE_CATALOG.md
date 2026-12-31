# Clavis MCP — Exhaustive Architecture Catalog (`v1.0.0`)

This catalog maps every directory, runtime module, governance manifest, release tool, static site asset, benchmark, test suite, and CI/CD workflow in Clavis MCP, together with the runtime `<CLAVIS_HOME>` state layout and the `v1.0.0` polyglot, protocol, and connector expansion architecture.

- **Creator & Copyright Owner:** `BiscuitMandatory` ([`LICENSE`](../LICENSE), [`NOTICE`](../NOTICE))
- **Runtime Dependency Count:** `0` (`100%` Python `>=3.11` standard library, verified at runtime via AST `SPDX-2.3` and `CycloneDX 1.6` + VEX/SSVC SBOMs)
- **MCP Protocol Surface:** `23` native tools + `5` legacy `0.2.x` compatibility tools, `7` built-in `resources` + `3` `resourceTemplates`, `6` turnkey `prompts`
- **Firewall & Governance Coverage:** `23` built-in checksum-validated detectors (incl. `LEI` & `SE_VAT_NUMBER`) + `3` optional sector detector packs (`statlig`, `juridik`, `foretag`), `4` regulatory profiles, and `10` compliance evidence packs (`compliance.py`)
- **Polyglot Coverage:** `20` programming, schema, shell, and infrastructure languages
- **Client Coverage:** `22` local desktop/IDE/CLI clients via `clavis init` + cloud OAuth 2.1 web connectors via `clavis connect`

---

## High-Level System Topology

```mermaid
flowchart TB
  subgraph Clients["22 Local Clients + Cloud OAuth 2.1 Connectors"]
    Local["stdio Clients (22)<br/>clavis init --windowless"]
    Remote["Streamable HTTP (/mcp) & SSE (/mcp/sse)<br/>ChatGPT · Claude.ai · Grok.com · Muse · Open WebUI · LibreChat"]
  end

  subgraph Edge["Optional WAN Edge Layer (Pure Stdlib)"]
    Proxy["edge_proxy.py + edge_oauth.py<br/>OAuth 2.1 PKCE S256 · Loopback Forwarder"]
    Relay["relay_client.py<br/>RFC 6455 WebSocket TLS+SNI"]
  end

  subgraph Core["Clavis MCP Core Process (src/clavis_mcp/ · 0 Third-Party Dependencies)"]
    GW["Category 1 · Gateway & Compact Wire<br/>gateway.py · compact.py"]
    FW["Category 3 · GDPR Firewall & 3-Layer Unbake<br/>firewall.py · security.py · policy.py"]
    IX["Category 2 · 20-Language Index, Slim Graph & Memory<br/>code_index.py · govtech_core.py · memory.py · tuner.py"]
    RN["Category 3 & 4 · Iron Wall Runner, 4-AI Hub & Edge Worker<br/>runner.py · ai_hub.py · edge_worker.py · adapters.py"]
    OP["Category 3 & 4 · Merkle Audit, Compliance, MEDIC & Supervisor<br/>audit.py · compliance.py · autonomic.py · supervisor.py"]
  end

  subgraph State["<CLAVIS_HOME> (Single-User 0700 / *SID ACL)"]
    DB[("index.db · clavis_graph.db · memory.db<br/>audit.jsonl · compliance_policy.json · gateway/ · owner-keys/")]
  end

  Local --> GW
  Remote --> Proxy --> GW
  Relay --> GW
  GW --> FW
  FW --> IX
  FW --> RN
  GW --> OP
  IX --> DB
  RN --> DB
  OP --> DB
```

---

## 10-Category Complete Repository File Inventory

Every tracked file in the repository belongs to one of ten architectural categories.

### Category 1 — Core Package Entry, Protocol Gateway & Wire Transport (`src/clavis_mcp/`)

| Path | Architectural Role |
| --- | --- |
| `src/clavis_mcp/__init__.py` | Canonical package version declaration (`__version__ = "1.0.0"`). |
| `src/clavis_mcp/__main__.py` | Module execution entry point (`python -m clavis_mcp`) delegating to `cli.main()`. |
| `src/clavis_mcp/py.typed` | PEP 561 marker enabling downstream static type verification. |
| `src/clavis_mcp/gateway.py` | MCP `2025-06-18` JSON-RPC 2.0 dispatcher, transports (`stdio`, Streamable HTTP `/mcp`, legacy `/mcp/sse` + `/mcp/messages`), OAuth 2.1 PKCE S256 server (`/.well-known/*`, `/register`, `/authorize`, `/token`, `/revoke`, `/internal/oauth/*`), `23` native tools + `5` legacy aliases, MCP `resources` (`resources/list`, `resources/templates/list`, `resources/read`), MCP `prompts` (`prompts/list`, `prompts/get`), `/healthz`, `/readyz`, and `/internal/peer/memory-sync`. |
| `src/clavis_mcp/compact.py` | Token-minimal plain-text wire renderers (`CLAVIS_COMPACT_WIRE=1` default) omitting duplicate `structuredContent` across all `23` tools and legacy compatibility endpoints. |

### Category 2 — Polyglot Code Index, Property Graph & Recall Engine (`src/clavis_mcp/`)

| Path | Architectural Role |
| --- | --- |
| `src/clavis_mcp/code_index.py` | Incremental SQLite WAL + FTS5 indexer across `20` languages (Python `ast` + bounded linear-pass structural parsers for TypeScript, JavaScript, Rust, Go, Java, Kotlin, C, C++, C#, SQL, Swift, PHP, Ruby, Dart, Shell, PowerShell, Protobuf, GraphQL, and Terraform/HCL), symbol search, reference resolution, maps, and `--prune` dead-root cleanup. |
| `src/clavis_mcp/govtech_core.py` | Sovereign algorithmic core: `ClavisPropertyGraph` (85%-slimmed lazy-disk node store + external-content FTS5 + ingest-time PageRank), 3-Way RRF Recall (`BM25` + `PageRank` + `ACT-R`), L0/L1/L2 knapsack budget packer, `SessionDeltaCache` (`[IN_SESSION]`), 3-Layer Recursive Unbake (`unbake_text`), RFC 6962 `MerkleTree`, 16-step safe batch pipeline, IP-pinned SSRF-hardened CKAN/DCAT-AP harvester, `SelfHealingWalDb`, and AST `SPDX-2.3` SBOM generator. |
| `src/clavis_mcp/memory.py` | Shared engineering and `business_private` SQLite WAL + FTS5 learning/ADR store with SHA-256 source-file pinning, staleness detection, `content_hash` + Jaccard deduplication, `lessons.md` Markdown mirror, and Dual-PC peer sync merging. |
| `src/clavis_mcp/tuner.py` | Coordinate recall weight optimizer (`ProfileTuner` -> `config/tuned_profile.json`) and SHA-256 Read-Back learning audit/pinner (`clavis tune`). |
| `src/clavis_mcp/benchmark.py` | Deterministic token-efficiency benchmark runner measuring `recall_project`, targeted symbol lookup, and 3-turn `SessionDeltaCache` savings against raw file/corpus baselines. |

### Category 3 — GDPR Firewall, Cryptographic Security, Iron Wall & Compliance Audit (`src/clavis_mcp/`)

| Path | Architectural Role |
| --- | --- |
| `src/clavis_mcp/firewall.py` | Bidirectional GDPR Art. 25/32 scrubber running `23` built-in detectors with mathematical checksum validators (`Luhn`, ISO 13616 `mod-97` IBAN, ISO 17442 `mod 97-10` `LEI`, `SE_VAT_NUMBER`, national IDs, `SE_PHONE`, PEM private keys, API tokens), `3` optional sector detector packs (`statlig`, `juridik`, `foretag` via `CLAVIS_FIREWALL_PACKS`), custom regex patterns, and the write-time memory hygiene gate (`check_memory_write_gate`, `classify_learning_write`). |
| `src/clavis_mcp/security.py` | Single-user OS ACL lockdown (`CLAVIS_STRICT_HOME_ACL=1`, POSIX `0700`/`0600` & Windows runtime `*SID` `icacls`), atomic file/JSON writers, salted token digests, sliding-window rate limiter, Windows trust-store CA loader, and pure-stdlib RFC 8032 Ed25519 key derivation, signing, and verification (`ed25519_public_key`, `ed25519_sign`, `ed25519_verify`, `verify_owner_certificate`). |
| `src/clavis_mcp/compliance.py` | EU & Swedish regulatory governance engine: fail-closed `<CLAVIS_HOME>/compliance_policy.json` verifier, `4` sector profiles (`statlig_myndighet`, `juridik_advokat`, `foretag_enterprise`, `sakerhetsskydd_airgap`), Chinese Wall `active_matter` (`CLAVIS_ACTIVE_MATTER`) isolation, `CLAVIS_AIRGAP` offline enforcement, `10` zero-PII compliance evidence packs, AST-verified `CycloneDX 1.6` + VEX/SSVC SBOM generator, and Ed25519-sealed RA-FS / Bokföringslagen `archive-bundle` builder. |
| `src/clavis_mcp/audit.py` | Append-only canonical JSON SHA-256 hash chain + RFC 6962 binary Merkle ledger (`audit.jsonl`) with salted `cid_*` client digests, logarithmic inclusion proofs, and GDPR / ISO 27001 / EU AI Act compliance exports. |
| `src/clavis_mcp/policy.py` | Fail-closed Iron Wall configuration loader (`<CLAVIS_HOME>/iron_wall.json` & `CLAVIS_*` environment rules: `forbidden_paths`, `protected_names`, `protected_ports`, `stale_markers`) and Dual-PC peer node policy (`peer.json`). |
| `src/clavis_mcp/runner.py` | Iron Wall subprocess runner enforcing `shell=False` argument vectors, command allow-lists, secret-file & traversal rejection, `CREATE_NO_WINDOW` on Windows, `read_only` tree hashing, disposable Git `worktree` branches, and pre-`direct` zip backups. |

### Category 4 — Turnkey CLI, 4-AI Hub, Edge Proxy/Worker, Relay & Autonomic Supervision (`src/clavis_mcp/`)

| Path | Architectural Role |
| --- | --- |
| `src/clavis_mcp/cli.py` | Turnkey `clavis` / `clavis-mcp` CLI (`init` across `22` local clients, `connect`, `export-rules`, `doctor`, `status`, `serve`, `mcp-stdio`, `index`, `benchmark`, `relay`, `audit`, `compliance` [`profiles`, `assess`, `pack`, `sbom-cyclonedx`, `archive-bundle`, `verify-policy`], `ai`, `daemon`, `maintain`, `sbom`, `tune`, `oauth`, `edge-proxy`, `edge-worker`). |
| `src/clavis_mcp/ai_hub.py` | 4-AI Orchestration Hub (`ai_engines`, `ai_delegate`, `ai_pipeline`, `clavis ai`) routing scrubbed prompts across local subscription CLIs (`agy`, `claude`, `codex`, `grok`, `copilot`) and HTTPS APIs, plus HMAC-SHA256 peer mesh authentication helpers. |
| `src/clavis_mcp/adapters.py` | Out-of-process JSON-RPC 2.0 custom adapter boundary (`ADAPTERS = {}` by default) isolating external MCP servers across a strict process and licence wall. |
| `src/clavis_mcp/autonomic.py` | `MedicEngine` non-destructive SQLite FTS5/WAL self-healing (`rebuild`/`REINDEX` before quarantine), bounded circuit breaker, and signed outbox. |
| `src/clavis_mcp/supervisor.py` | Blue/Green `DaemonSupervisor` managing active (`:7625`) and staging (`:7626`) windowless gateways, Task Scheduler XML (`HighestAvailable` / `LeastPrivilege`), and `<2s` rollback. |
| `src/clavis_mcp/edge_oauth.py` | Standalone pure-stdlib OAuth 2.1 client/token store for WAN edge proxy deployments with DCR deduplication and scope ceilings. |
| `src/clavis_mcp/edge_proxy.py` | WAN OAuth 2.1 reverse proxy forwarding `/mcp*`, `/internal/peer/memory-sync`, and `/internal/clavis-peer/<node>/mcp` over loopback to `:7625`. |
| `src/clavis_mcp/edge_worker.py` | Unified `--role primary|relay` CLI execution worker enforcing `MAX_WAIT_SECONDS = 120`, Iron Wall rules, privacy (`410` on conversation endpoints), and windowless execution. |
| `src/clavis_mcp/relay_client.py` | Pure-stdlib RFC 6455 WebSocket tunnel client with TLS+SNI, loopback HTTP forwarder, and bidirectional firewall scrubbing (`clavis relay`). |
| `src/clavis_mcp/support.py` | Voluntary community support URL helper (`https://paypal.me/BiscuitMandatory`). |

### Category 5 — Legal, Governance, Registry & Packaging Manifests (Repository Root)

| Path | Architectural Role |
| --- | --- |
| `LICENSE` | Clavis MCP Sovereign & Commercial Dual License v1.0 (`LicenseRef-Clavis-Sovereign-Dual-1.0`, `Copyright 2026 BiscuitMandatory. All Rights Reserved.`). |
| `NOTICE` | Exclusive copyright, trademark, creator Ed25519 issuer key, and dual-licensing notice for `Clavis MCP` and `BiscuitMandatory`. |
| `pyproject.toml` | PEP 621 zero-dependency Python `>=3.11` build manifest (`dependencies = []`, console scripts `clavis` and `clavis-mcp`, `ruff` and `pytest` settings). |
| `server.json` | Official MCP Registry (`2025-12-11` schema) manifest for `io.github.BiscuitMandatory/clavis-mcp`. |
| `publiccode.yml` | Bilingual (`en`, `sv`, `localisationReady: true`) public-sector `publiccode.yml` v0.4 software catalog descriptor (`mainCopyrightOwner: "BiscuitMandatory"`) aligned with DIGG Offentlig kod and LOU (`2016:1145`). |
| `codemeta.json` | CodeMeta v3.0 software citation metadata (`author` and `copyrightHolder`: `BiscuitMandatory`). |
| `feature_list.json` | Executable specification checklist pairing core subsystems with reproducible verification one-liners. |
| `Dockerfile` | Hardened non-root (`USER 65532:65532`) `python:3.12-slim` container build with `/readyz` healthcheck and zero extra packages. |
| `.dockerignore` | Container build context exclusions preventing `.git`, local state, tests, or caches from entering container layers. |
| `.env.example` | Documented reference template for all optional `CLAVIS_*` environment variables. |
| `.gitignore` | Repository ignore rules blocking `.env`, `.clavis`, `*.clv1`, `*.seed.hex`, private keys, virtual environments, and build outputs. |

### Category 6 — Architecture, Operations, Connector & Governance Documentation (`/` & `docs/`)

| Path | Architectural Role |
| --- | --- |
| `README.md` | Top-level overview, quick start, architecture diagram, measured benchmarks, 23-tool table, MCP resources/prompts summary, and documentation links. |
| `SPEC.md` | Normative technical specification for schemas, MCP wire contracts, 20-language indexing, resources/prompts, OAuth 2.1, firewall, Merkle audit ledger, and edge modules. |
| `RUNBOOK.md` | Production operations manual covering self-hosting, TLS proxies/tunnels, online SQLite backup/restore, key rotation, incident response, and GDPR erasure. |
| `SECURITY.md` | Threat model, trust boundaries, 23 built-in detector reference, OS ACL model, and coordinated private vulnerability disclosure policy. |
| `CONTRIBUTING.md` | Clean-room, zero-dependency, fail-closed engineering rules, test matrix, DCO sign-off, and maintainer release workflow. |
| `CODE_OF_CONDUCT.md` | Contributor Covenant community conduct guidelines. |
| `CHANGELOG.md` | Semantic Versioning release changelog across `0.1.0`, `0.2.0`, `0.2.1`, and `1.0.0`. |
| `docs/ARCHITECTURE_CATALOG.md` | This exhaustive 10-category repository file catalog, `<CLAVIS_HOME>` state guide, and `v1.0.0` expansion design document. |
| `docs/EU_SWEDEN_COMPLIANCE.md` | Exhaustive EU (AI Act, GDPR, NIS2, CRA CycloneDX 1.6 + SPDX-2.3 + VEX/SSVC, DORA, eIDAS 2.0, `LicenseRef-Clavis-Sovereign-Dual-1.0`/EUPL-1.2 notes) and Swedish (Dataskyddslagen, OSL/eSam, Säkerhetsskyddslagen physical air-gap boundary, Förvaltningslagen, Arkivlagen/RA-FS, Cybersäkerhetslagen, Advokatsamfundet VRGA, Bokföringslagen, FHL, LOU/DIGG, DOS-lagen, Öppna data-lagen) compliance reference. |
| `docs/SECTOR_PLAYBOOKS.md` | Actionable daily operational blueprints, neutralized threats, and verification commands across `statlig_myndighet`, `juridik_advokat` (`active_matter` Chinese Walls), `foretag_enterprise`, and `sakerhetsskydd_airgap`. |
| `docs/CONNECTORS.md` | Turnkey connector handbook for all `22` local clients (`clavis init`), cloud OAuth 2.1 web connectors (`clavis connect`), agent rule exports (`clavis export-rules`), MCP `resources` & `prompts`, tunnels, Docker, and custom adapters. |
| `docs/MIGRATION.md` | Compact wire (`CLAVIS_COMPACT_WIRE=1`) migration guide, tool signatures, session delta semantics, and configurable Iron Wall setup. |
| `docs/DEPLOY_WINDOWS.md` | Windows staging verification (`:7626`), windowless `pythonw.exe -u` cutover, backup, and rollback guide. |
| `docs/iron_wall.example.json` | Neutral template for `<CLAVIS_HOME>/iron_wall.json` (`forbidden_paths`, `protected_names`, `protected_ports`, `stale_markers`). |

### Category 7 — Release Automation, Clean-Room Export, Guard Hooks & Plugin Bundle (`scripts/` & `.agents/`)

| Path | Architectural Role |
| --- | --- |
| `scripts/release_sanitizer.py` | Track A clean-room AST & firewall audit rejecting private hostnames, OS user paths, non-sovereign runtimes, PII/secrets, and third-party imports. |
| `scripts/release_dual_track.py` | Dual-Track distribution builder assembling Track A (`public-g2c` with `SPDX-2.3` SBOM and `SHA256SUMS`) and Track B (`private-owner-g2g`). |
| `scripts/export_public_clavis.py` | Clean-room public repository exporter assembling and verifying the public `BiscuitMandatory/clavis` tree and GitHub Pages artifact. |
| `scripts/verify_build_complete.py` | AST syntax, zero-placeholder, and 100%-stdlib completeness verifier (CLI gate and Stop hook). |
| `scripts/guard_iron_wall.py` | Track B pre-tool execution guard enforcing Iron Wall path/port/command rules (excluded from public export). |
| `scripts/cutover_to_clavis_super.py` | Track B dry-run-by-default Blue/Green staging cutover helper refusing live/protected ports (excluded from public export). |
| `scripts/ally_wan_qa_runner.py` | Maintainer-only Dual-PC & WAN live QA runner (excluded from Track A and public export). |
| `.agents/plugins/clavis-mcp/plugin.json` | Turnkey agent plugin metadata manifest (`clavis-mcp` `1.0.0`). |
| `.agents/plugins/clavis-mcp/mcp_config.json` | Plugin stdio MCP server definition isolating state in `${PLUGIN_DATA}`. |
| `.agents/hooks.json` | Track B lifecycle hooks wiring `guard_iron_wall.py` and `verify_build_complete.py` (excluded from public export). |
| `.agents/receipts/BUILD_RECEIPT.json` | Maintainer-only local build verification receipt (excluded from public export). |
| `.agents/receipts/ally_qa_audit.json` | Maintainer-only live QA audit receipt (excluded from public export). |

### Category 8 — Static Showcase Website, Brand Assets & Headless Browser Verification (`site/` & `assets/`)

| Path | Architectural Role |
| --- | --- |
| `assets/logo.svg` | Primary vector emblem referenced by `README.md` and `server.json`. |
| `assets/clavis-icon.jpg` | Raster icon asset packaged with distributions. |
| `site/public/index.html` | Static GitHub Pages landing page featuring interactive benchmark explorer, token calculator, client tabs, and feature comparison matrix. |
| `site/public/docs.html` | Static web documentation covering quick start, `22` local clients + cloud connectors, `23` tools, `7` `resources` / `3` URI templates / `6` `prompts`, and CLI commands (incl. `clavis compliance`). |
| `site/public/security.html` | Static Trust Center covering OAuth 2.1 PKCE, 3-Layer Unbake, `23` built-in detectors + `3` sector packs, Iron Wall, RFC 6962 Merkle proofs, and SPDX-2.3 / CycloneDX 1.6 zero-dependency verification. |
| `site/public/compliance.html` | Static EU & Sweden Regulatory & Sector Trust Center mapping EU regulations, Swedish national laws, the `4` sector profiles, `10` compliance packs, and `clavis compliance` workflows. |
| `site/public/app.js` | Zero-dependency frontend interactivity module with synced `BENCH` data, scenario explorer, calculator, ARIA tablist, and clipboard handler. |
| `site/public/theme-init.js` | External CSP-safe theme bootstrapper (`dark`, `light`, OS preference). |
| `site/public/styles.css` | Responsive WCAG AA stylesheet (`360px` mobile stacked cards through `1280px+` desktop). |
| `site/public/_headers` | Strict security headers (`Content-Security-Policy` blocking inline scripts/styles, `HSTS`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`). |
| `site/public/benchmarks/latest_results.json` | Synced public copy of `benchmarks/latest_results.json` served via GitHub Pages. |
| `site/public/logo.svg` | Deployed site vector logo. |
| `site/public/favicon.svg` | Browser tab vector favicon. |
| `site/public/og-card.svg` | Social preview OpenGraph card image. |
| `site/public/clavis-icon.jpg` | Deployed site raster icon. |
| `site/public/robots.txt` | Crawler policy pointing to `https://biscuitmandatory.github.io/clavis/sitemap.xml`. |
| `site/public/sitemap.xml` | Canonical XML sitemap for `https://biscuitmandatory.github.io/clavis/`. |
| `site/verify.mjs` | Static site verifier and `--sync` tool enforcing benchmark number parity, broken-link checks, ARIA integrity, CSP rules, and zero PII/emails. |
| `site/browser-check.mjs` | Headless Chrome DevTools Protocol E2E suite testing `360px`/`1280px` layouts, dark/light themes, keyboard navigation, clipboard, and zero console warnings/errors. |

### Category 9 — Deterministic Token Benchmarks & Verification Test Suite (`benchmarks/` & `tests/`)

| Path | Architectural Role |
| --- | --- |
| `benchmarks/run_benchmark.py` | Script regenerating `benchmarks/latest_results.json` against `src/clavis_mcp/`. |
| `benchmarks/latest_results.json` | Canonical measured token-savings dataset (`recall_project`, `get_symbol_body`, 3-turn `rrf_recall` + `SessionDeltaCache`). |
| `benchmarks/tool_payload_sizes.py` | Compact wire payload byte/token measurement utility. |
| `benchmarks/tool_payload_after.json` | Recorded compact-wire payload size baseline. |
| `tests/__init__.py` | Test suite package initializer enabling `python -m unittest discover -s tests`. |
| `tests/conftest.py` | Cross-platform pytest isolation fixture redirecting `CLAVIS_HOME`, `HOME`, `USERPROFILE`, `APPDATA`, and `XDG_CONFIG_HOME` into temporary directories. |
| `tests/test_code_index.py` | Polyglot parser tests across all `20` languages, FTS5 ranking, reference resolution, maps, and recall budgets. |
| `tests/test_gateway_oauth.py` | Live HTTP & stdio tests for OAuth 2.1 PKCE S256, DCR, scopes, `23` tools, MCP `resources`, and MCP `prompts`. |
| `tests/test_cli.py` | Turnkey CLI tests across all `22` local clients (`init`, backups, JSONC/TOML/BOM safety), `connect`, `export-rules`, `doctor`, `status`, and `audit`. |
| `tests/test_firewall.py` | True-positive and checksum near-miss tests across `23` built-in detectors and custom rules. |
| `tests/test_compliance.py` | EU/Swedish sector profiles, `10` compliance packs, Ed25519 sign/verify, Chinese Wall isolation, air-gap lockdown, CycloneDX 1.6 SBOM, RA-FS/BFL archive bundles, and GDPR Art. 15/17 erasure tests. |
| `tests/test_memory.py` | Shared learning storage, ADR numbering, deduplication, SHA-256 staleness, and `lessons.md` export tests. |
| `tests/test_runner.py` | Iron Wall `shell=False`, allow-list, `read_only` violation, and Git `worktree` isolation tests. |
| `tests/test_iron_wall_config.py` | Fail-closed `<CLAVIS_HOME>/iron_wall.json` schema validation and custom forbidden path/port/name tests. |
| `tests/test_audit.py` | Hash-chained audit ledger, salted client IDs, tamper detection, and compliance export tests. |
| `tests/test_relay_client.py` | Pure-stdlib RFC 6455 WebSocket tunnel framing, loopback forwarder, and bidirectional scrubbing tests. |
| `tests/test_adapters_licensing.py` | Out-of-process custom adapter JSON-RPC boundary and Ed25519 commercial license gate verification tests. |
| `tests/test_compact_wire.py` | Compact plain-text MCP wire format tests (`CLAVIS_COMPACT_WIRE=1` vs `0`). |
| `tests/test_stateless_session.py` | Honest session handling tests verifying stateless connectors never receive premature `[IN_SESSION]` placeholders. |
| `tests/test_redesign.py` | Free compact architecture invariants, hygiene rules, and retired-module absence checks. |
| `tests/test_review_fixes.py` | Regression tests for edge-case review findings across indexing, scrubbing, and OAuth flows. |
| `tests/test_pr8_strict_caps.py` | Strict payload, line-length, and memory cap enforcement tests. |
| `tests/test_graph_sync_lock.py` | Concurrent property-graph ingestion and thread/file lock safety tests. |
| `tests/test_adversarial_v020.py` | Adversarial fuzzing across malformed HTTP frames, oversized payloads, path traversal, and OAuth replay attacks. |
| `tests/test_sovereign_full.py` | Full `v1.0.0` sovereign subsystem test suite (3-Layer Unbake, RFC 6962 Merkle proofs, WAL chaos self-healing, AiHub, DaemonSupervisor, ProfileTuner). |
| `tests/test_masterpiece_regressions.py` | End-to-end regressions covering compact wire, SSE client isolation, Dual-PC memory sync, Edge Proxy/Worker, Ed25519 owner certificates, 20-language graph extraction, MCP `resources`/`prompts`, 22-client `init`, and `NOTICE` release packaging. |

### Category 10 — GitHub Actions CI/CD, Dual-Repo Release & Community Workflows (`.github/`)

| Path | Architectural Role |
| --- | --- |
| `.github/workflows/ci.yml` | Continuous integration matrix across Linux (Python `3.11`, `3.12`, `3.13`) and Windows (Python `3.12`), clean-room firewall scan, and `site/public/app.js` check. |
| `.github/workflows/release-dual-track.yml` | Automated Dual-Track (`public-g2c` + `private-owner-g2g`) verification and release bundle workflow. |
| `.github/workflows/release.yml` | Tagged `v*` release build (`uv build`), SPDX verification, and GitHub Release publisher. |
| `.github/workflows/pages.yml` | Static site verification (`node site/verify.mjs`) and GitHub Pages deployment to `https://biscuitmandatory.github.io/clavis/`. |
| `.github/workflows/community-autonomy.yml` | Automated issue/PR triage and governance hygiene workflow. |
| `.github/FUNDING.yml` | Voluntary support link configuration (`https://paypal.me/BiscuitMandatory`). |
| `.github/PULL_REQUEST_TEMPLATE.md` | Pull request verification checklist (stdlib purity, clean-room scan, tests, docs, DCO). |
| `.github/ISSUE_TEMPLATE/bug_report.yml` | Structured bug report form with explicit secret-redaction reminder. |
| `.github/ISSUE_TEMPLATE/feature_request.yml` | Structured feature proposal form aligned with zero-dependency core principles. |
| `.github/DISCUSSION_TEMPLATE/feedback.yml` | Community feedback discussion template. |
| `.github/DISCUSSION_TEMPLATE/ideas.yml` | Architecture and connector idea discussion template. |

---

## Runtime State Layout (`<CLAVIS_HOME>`)

All mutable runtime data is isolated inside `CLAVIS_HOME` (default `~/.clavis` on POSIX/macOS, `%USERPROFILE%\.clavis` on Windows) under single-user permissions (`0700`/`0600` on POSIX, runtime `*SID` `icacls` on Windows when `CLAVIS_STRICT_HOME_ACL=1`).

| Relative Path in `<CLAVIS_HOME>` | Persistence Class | Purpose |
| --- | --- | --- |
| `index.db` (`-wal`, `-shm`) | Rebuildable cache | 20-language SQLite WAL + FTS5 symbol, file, and reference index (`clavis index`). |
| `clavis_graph.db` (`-wal`, `-shm`) | Rebuildable cache | 85%-slimmed `ClavisPropertyGraph` storing node signatures, `body_sha12`, aggregated edges, PageRank scores, and external-content FTS5 (slices source bodies lazily from disk). |
| `memory.db`, `lessons.md` | Primary durable state | Shared architectural lessons & ADRs (`engineering` and `business_private` namespaces) plus human-readable engineering Markdown mirror. |
| `audit.jsonl`, `audit.jsonl.lock` | Compliance ledger | Append-only SHA-256 hash chain + RFC 6962 binary Merkle tree recording tool calls and redaction counts with zero PII. |
| `gateway/oauth_state.json` | Auth state | OAuth 2.1 registered clients, salted SHA-256 token digests, and persistent 32-byte `client_salt`. |
| `gateway/oauth_admin.json` | Loopback auth | Local owner admin token enabling `clavis oauth` and loopback `edge_proxy` forwarding. |
| `iron_wall.json` | Local security policy | Optional fail-closed deployment policy (`forbidden_paths`, `protected_names`, `protected_ports`, `stale_markers`). |
| `compliance_policy.json` | Regulatory governance policy | Optional fail-closed EU/Swedish compliance baseline (`schema_version`, `profile_id`, `active_matter`, `air_gap_enforced`, `detector_packs`, `default_retention_years`, `max_visibility`) verified by `clavis compliance verify-policy`. |
| `peer.json` | Federation wiring | Optional Dual-PC peer URLs and node names for `/internal/peer/memory-sync` and peer delegation. |
| `firewall_patterns.json` | Custom detectors | Optional user-defined `{ "KIND": "regex" }` redaction rules. |
| `config/tuned_profile.json` | Recall weights | Coordinate-tuned BM25 / PageRank / ACT-R ranking profile emitted by `clavis tune`. |
| `owner-keys/` | Cryptographic identity | Creator RFC 8032 Ed25519 owner certificate directory (`clavis_owner_ed25519.pub.hex`, `owner_sovereign.clv1`, and non-secret `OWNER_LICENSE_CERTIFICATE.*` receipts; private `.seed.hex` stays solely on the creator's primary signing workstation). |
| `jobs/<job_id>.json` | Execution records | Scrubbed stdout/stderr, status, duration, and redaction counts for `cli_run` jobs. |
| `worktrees/<job_id>/`, `backups/<job_id>.zip` | Isolation sandboxes | Disposable Git worktrees awaiting `apply`/`discard` and pre-`direct` zip snapshots. |

---

## `v1.0.0` Architectural Expansion Design

### 1. 20-Language Polyglot Code & Schema Index (`code_index.py` -> `govtech_core.py`)

`parse_source(source, language)` powers both `CodeIndex` (`index.db`) and `ClavisPropertyGraph` (`clavis_graph.db`) using Python's `ast` module for Python and bounded (`line <= 4000` chars), comment/string-masked single-pass structural parsers for 19 additional languages:

- **Original 11 languages:** `python` (`.py`), `typescript` (`.ts`, `.tsx`), `javascript` (`.js`, `.jsx`, `.mjs`, `.cjs`), `rust` (`.rs`), `go` (`.go`), `java` (`.java`), `kotlin` (`.kt`, `.kts`), `c` (`.c`, `.h`), `cpp` (`.cpp`, `.cc`, `.cxx`, `.hpp`, `.hh`), `csharp` (`.cs`), `sql` (`.sql`).
- **Expanded 9 languages (`v1.0.0`):**
  - `swift` (`.swift`) — `import`, `class`/`struct`/`enum`/`protocol`/`actor`/`extension` with inheritance edges, `func`, `typealias`, call sites.
  - `php` (`.php`) — `namespace`, `use` imports, `class`/`interface`/`trait`/`enum` (`extends`/`implements`), `function`, call sites.
  - `ruby` (`.rb`) — `require`/`require_relative`, `module`, `class < Base` inheritance, `def` / `self.method` with `end`-depth tracking.
  - `dart` (`.dart`) — `import`, `class`/`mixin`/`enum`/`extension`/`typedef`, top-level and class methods.
  - `shell` (`.sh`, `.bash`, `.zsh`) — `function name` and POSIX `name() {` definitions, `.` / `source` includes.
  - `powershell` (`.ps1`, `.psm1`) — `function Verb-Noun`, `filter`, `class`, `enum`, dot-sourced script imports.
  - `protobuf` (`.proto`) — `package`, `import`, `service`, `rpc`, `message`, `enum`.
  - `graphql` (`.graphql`, `.gql`) — `type`, `interface`, `union`, `enum`, `input`, `scalar`, `directive`.
  - `hcl` (`.tf`, `.hcl`) — Terraform/HCL `resource "<type>" "<name>"` (`qualname="<type>.<name>"`), `data`, `module`, `variable`, `output`, `provider`.

### 2. Full MCP Protocol Triad: `tools` + `resources` + `prompts` (`gateway.py`)

Alongside the `23` native MCP tools, `McpServer` advertises `tools`, `resources`, and `prompts` during `initialize`:

- **`7` Built-In Resources (`clavis:read`, firewall-scrubbed & audited):**
  - `clavis://status/health` (`application/json`) — SQLite WAL, Merkle audit chain, and server readiness summary.
  - `clavis://projects` (`application/json`) — Indexed project catalog with file and symbol totals.
  - `clavis://memory/lessons` (`text/markdown`) — Shared engineering learnings and ADRs (`lessons.md` view).
  - `clavis://compliance/sbom` (`application/spdx+json`) — Live AST-verified zero-dependency `SPDX-2.3` SBOM.
  - `clavis://compliance/sbom-cyclonedx` (`application/vnd.cyclonedx+json`) — Live AST-verified zero-dependency `CycloneDX 1.6` SBOM with VEX / CISA SSVC metadata.
  - `clavis://compliance/profiles` (`application/json`) — All `4` EU & Swedish sector compliance profiles, statutory mappings, and default controls.
  - `clavis://compliance/posture` (`application/json`) — Live deterministic EU & Swedish regulatory posture evaluation.
- **`3` Resource URI Templates (`clavis:read`, firewall-scrubbed & audited):**
  - `clavis://project/{project}/map` (`text/plain`) — Token-budgeted structural project outline.
  - `clavis://compliance/profile/{profile_id}` (`application/json`) — Control baseline and policy template for `{profile_id}` (`statlig_myndighet`, `juridik_advokat`, `foretag_enterprise`, `sakerhetsskydd_airgap`).
  - `clavis://compliance/pack/{pack_type}` (`application/json`) — Live zero-PII compliance evidence pack across all `10` pack IDs.
- **`6` Prompts (`clavis:read`, argument-validated & firewall-scrubbed):**
  - `clavis-onboard-project` (`project?`) — Token-minimal onboarding workflow combining `list_projects`, `project_map`, and `recall_project`.
  - `clavis-blast-radius` (`symbol`, `project?`) — Pre-change dependency analysis combining `get_symbol_body`, `find_references`, and `impact_radius`.
  - `clavis-compliance-audit` (`since?`) — Governance and security verification workflow using `server_health`, `sbom_verify`, and `compliance_report`.
  - `clavis-swedish-public-sector-review` (`profile?`, `since?`) — Guided Swedish OSL (`2009:400`) / eSam, Förvaltningslagen, and EU AI Act Art. 27 FRIA review.
  - `clavis-legal-matter-review` (`matter`, `query?`) — Guided Advokatsamfundet `VRGA` Chinese Wall `active_matter` review with Merkle verification.
  - `clavis-incident-72h-readiness` (`since`, `framework?`) — Tamper-evident 72-hour incident readiness extraction for GDPR Art. 33 and NIS2 Art. 23.

### 3. 22 Local Clients + Cloud Connector Recipes & Rule Exporter (`cli.py`)

- **`clavis init` (`22` local clients):** Safely merges stdio (`--windowless` on Windows using `pythonw.exe -u`) or `--http-url` entries into JSON, JSONC, BOM-prefixed UTF-8, and TOML configurations with timestamped `.clavis-backup-*` rollback files across Claude Code, Claude Desktop, Codex, Grok CLI, GrokBot, GrokBuild, Cursor, VS Code, Windsurf, Copilot CLI, Antigravity, Zed, Cline, Roo Code, Kilo Code, Continue, OpenCode, Trae, Kiro, Amazon Q, JetBrains Junie, and Augment Code.
- **`clavis connect`:** Emits ready-to-paste Streamable HTTP, SSE, OAuth 2.1 discovery URLs, and tunnel/container commands for ChatGPT, Claude.ai, Grok.com, Muse, Open WebUI, LibreChat, Docker, Cloudflare Tunnel, Tailscale Funnel, MCP Inspector, and `curl`.
- **`clavis export-rules`:** Generates compact agent instruction files (`CLAUDE.md`, `AGENTS.md`, `.cursor/rules/clavis.mdc`, `.github/copilot-instructions.md`, `.windsurfrules`) teaching AI coding agents token-minimal Clavis tool discipline.

### 4. Pure-Stdlib RFC 8032 Ed25519 Signing, License Verification & EU/Sweden Compliance (`security.py`, `compliance.py`)

Clavis MCP is licensed under **Clavis MCP Sovereign & Commercial Dual License v1.0** (`LicenseRef-Clavis-Sovereign-Dual-1.0`, `Copyright 2026 BiscuitMandatory. All Rights Reserved.`). Local single-workstation loopback/stdio evaluation (`community-eval`) runs without a key; commercial/WAN/federation (`commercial-pro`) and EU/Swedish regulated governance (`enterprise-gov`) require a signed RFC 8032 Ed25519 `CLV1.*` certificate pinned to the creator public key:

- `ed25519_public_key(seed_bytes)`, `ed25519_sign(seed_bytes, message)`, and `ed25519_verify(pub_bytes, message, sig_bytes)` implement deterministic RFC 8032 Ed25519 key derivation, signing, and point-decompression verification over $\mathbb{F}_{2^{255}-19}$ in pure Python `int` arithmetic and `hashlib.sha512`.
- `verify_owner_certificate(home)` / `require_commercial_license(...)` checks `<CLAVIS_HOME>/owner-keys/owner_sovereign.clv1`, `CLAVIS_LICENSE_KEY`, and `<CLAVIS_HOME>/license.clv1` against `_TRUSTED_ISSUER_PUBLIC_KEYS` (`CREATOR_ED25519_PUBLIC_KEY_HEX`), reporting only sanitized non-secret metadata (`community-eval`, `commercial-pro`, `enterprise-gov`, or `sovereign-owner`) in `clavis license status|verify`, `clavis status`, `clavis doctor`, `/readyz`, and `server_health`.
- `compliance.py` (`clavis compliance profiles|assess|pack|sbom-cyclonedx|archive-bundle|verify-policy`) unifies `4` sector governance profiles (`statlig_myndighet`, `juridik_advokat`, `foretag_enterprise`, `sakerhetsskydd_airgap`), `10` zero-PII evidence packs, dual `SPDX-2.3` + `CycloneDX 1.6` (with VEX/SSVC) SBOMs, and Ed25519-sealed RA-FS / Bokföringslagen archive bundles (see [`docs/EU_SWEDEN_COMPLIANCE.md`](EU_SWEDEN_COMPLIANCE.md) and [`docs/SECTOR_PLAYBOOKS.md`](SECTOR_PLAYBOOKS.md)).
