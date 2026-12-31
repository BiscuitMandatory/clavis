# Clavis MCP — EU & Sweden Regulatory Compliance Reference (`v1.0.0`)

This reference documents how Clavis MCP (`src/clavis_mcp/compliance.py`, `firewall.py`, `security.py`, `audit.py`, `govtech_core.py`, `policy.py`, `runner.py`, and `gateway.py`) supports technical, cryptographic, and operational compliance across European Union regulations and Swedish national legislation.

> **Legal disclaimer & shared responsibility:** Clavis MCP is sovereign technical governance infrastructure owned by `BiscuitMandatory` and licensed under `LicenseRef-Clavis-Sovereign-Dual-1.0`. Running Clavis MCP provides deterministic technical safeguards, cryptographic audit evidence, data-minimisation controls, and zero-dependency supply-chain verification, **but legal compliance always remains the responsibility of the deploying organisation (personuppgiftsansvarig / verksamhetsutövare)** together with its Data Protection Officer (DPO / dataskyddsombud), CISO, archival authority, and legal counsel.

---

## Contents

1. [Compliance Architecture Overview](#1-compliance-architecture-overview)
2. [Part A — European Union Regulatory Mapping](#2-part-a--european-union-regulatory-mapping)
   - [2.1 EU Artificial Intelligence Act (`2024/1689`)](#21-eu-artificial-intelligence-act-regulation-eu-20241689)
   - [2.2 General Data Protection Regulation — GDPR (`2016/679`)](#22-general-data-protection-regulation--gdpr-regulation-eu-2016679)
   - [2.3 NIS2 Directive (`2022/2555`)](#23-nis2-directive-directive-eu-20222555)
   - [2.4 Cyber Resilience Act — CRA (`2024/2847`)](#24-cyber-resilience-act--cra-regulation-eu-20242847)
   - [2.5 Digital Operational Resilience Act — DORA (`2022/2554`)](#25-digital-operational-resilience-act--dora-regulation-eu-20222554)
   - [2.6 eIDAS 2.0 (`2024/1183` amending `910/2014`) & RFC 8032 Ed25519 Seals](#26-eidas-20-regulation-eu-20241183-amending-9102014--rfc-8032-ed25519-seals)
   - [2.7 Sovereign & Commercial Licensing (`LicenseRef-Clavis-Sovereign-Dual-1.0` & `EUPL-1.2` Interoperability)](#27-sovereign--commercial-licensing-licenseref-clavis-sovereign-dual-10--eupl-12-interoperability)
3. [Part B — Swedish National Legislation Mapping](#3-part-b--swedish-national-legislation-mapping)
   - [3.1 Dataskyddslagen (`2018:218`) 3 kap. 10 § & IMY](#31-dataskyddslagen-2018218-3-kap-10---imy)
   - [3.2 OSL (`2009:400`), Tryckfrihetsförordningen (`TF 2 kap.`) & eSam Cloud Sovereignty](#32-offentlighets--och-sekretesslagen--osl-2009400-tf-2-kap--esam-cloud-sovereignty)
   - [3.3 Säkerhetsskyddslagen (`2018:585`) & Säkerhetsskyddsförordningen (`2021:955`)](#33-säkerhetsskyddslagen-2018585--säkerhetsskyddsförordningen-2021955)
   - [3.4 Förvaltningslagen (`2017:900`)](#34-förvaltningslagen-2017900)
   - [3.5 Arkivlagen (`1990:782`) & Riksarkivets föreskrifter (`RA-FS`)](#35-arkivlagen-1990782--riksarkivets-föreskrifter-ra-fs)
   - [3.6 Cybersäkerhetslagen & MSB Incident Readiness](#36-cybersäkerhetslagen--msb-incident-readiness)
   - [3.7 Advokatsamfundet `VRGA` (`§§ 2.2`, `3`) & Rättegångsbalken (`RB 36:5`)](#37-advokatsamfundet-vrga--22-3--rättegångsbalken-rb-36-kap-5-)
   - [3.8 Bokföringslagen (`1999:1078` 7 kap.)](#38-bokföringslagen-19991078-7-kap)
   - [3.9 Lag (`2018:558`) om företagshemligheter (`FHL`)](#39-lag-2018558-om-företagshemligheter-fhl)
   - [3.10 LOU (`2016:1145`) & DIGG Offentlig kod](#310-lagen-om-offentlig-upphandling--lou-20161145--digg-offentlig-kod)
   - [3.11 DOS-lagen (`2018:1937`) & Lag (`2023:254`) Accessibility (`WCAG 2.1/2.2 AA`)](#311-dos-lagen-20181937--lag-2023254-om-vissa-produkters-och-tjänsters-tillgänglighet)
   - [3.12 Öppna data-lagen (`2022:818`) & High-Value Datasets (`HVDi`)](#312-öppna-data-lagen-2022818--high-value-datasets-hvdi)
4. [Part C — Policy Schema, Profiles, Detectors, Packs & CLI Reference](#4-part-c--policy-schema-profiles-detectors-packs--cli-reference)
   - [4.1 `<CLAVIS_HOME>/compliance_policy.json` Schema](#41-clavis_homecompliance_policyjson-schema)
   - [4.2 The 4 Regulatory Governance Profiles](#42-the-4-regulatory-governance-profiles)
   - [4.3 Firewall Coverage: 23 Built-In Detectors + 3 Sector Packs](#43-firewall-coverage-23-built-in-detectors--3-sector-packs)
   - [4.4 The 10 Compliance Evidence Packs](#44-the-10-compliance-evidence-packs)
   - [4.5 MCP Compliance Resources, URI Templates & Prompts (`7` / `3` / `6`)](#45-mcp-compliance-resources-uri-templates--prompts-7--3--6)
   - [4.6 `clavis compliance` CLI Reference](#46-clavis-compliance-cli-reference)

---

## 1. Compliance Architecture Overview

Clavis MCP interposes a deterministic, zero-dependency Python `>=3.11` standard-library control plane between AI agents (`22` local desktop/IDE/CLI clients and cloud OAuth 2.1 connectors) and an organisation's codebases, architectural memory, and command execution tools:

```mermaid
flowchart LR
  Agents["AI Clients (22 Local + OAuth 2.1)"] --> GW["Gateway (gateway.py)<br/>OAuth 2.1 PKCE S256 · Scopes"]
  GW --> FW["Firewall (firewall.py + govtech_core.py)<br/>3-Layer Unbake · 23 Detectors + 3 Sector Packs"]
  FW --> CP["Compliance Engine (compliance.py)<br/>4 Profiles · 10 Packs · Policy Verifier"]
  CP --> ST[("<CLAVIS_HOME> (0700 / *SID ACL)<br/>audit.jsonl RFC 6962 Merkle · SQLite WAL")]
  CP --> SB["Dual SBOM & Archive Sealing (security.py)<br/>SPDX-2.3 · CycloneDX 1.6 + VEX · Ed25519"]
```

Key architectural invariants backing every regulatory mapping below:

- **100% Python standard library (`0` third-party runtime dependencies):** Verified dynamically via AST inspection in both `SPDX-2.3` (`clavis sbom`, `sbom_verify`) and `CycloneDX 1.6` (`clavis compliance sbom-cyclonedx`).
- **Bidirectional 3-Layer Recursive Unbake + `23` built-in checksum-validated detectors + `3` optional sector packs (`statlig`, `juridik`, `foretag`):** Redacts secrets, financial identifiers, `LEI`, `SE_VAT_NUMBER`, and personal identifiers before data enters storage, prompts, or tool outputs, recording only detector kind and byte span (`[REDACTED:<KIND>]`).
- **Zero-PII RFC 6962 Binary Merkle Audit Ledger (`audit.jsonl`):** Domain-separated leaf (`0x00`) and interior node (`0x01`) SHA-256 tree plus canonical linear hash chain, enabling logarithmic inclusion proofs without ever storing personal data in audit logs.
- **Pure-stdlib RFC 8032 Ed25519 signing & verification (`security.py`):** `ed25519_public_key`, `ed25519_sign`, and `ed25519_verify` provide offline cryptographic seals for compliance packs, SBOMs, and archival bundles without native C extensions.
- **MCP surface parity:** `23` native MCP tools, `7` built-in MCP resources, `3` resource URI templates, and `6` turnkey prompts.

---

## 2. Part A — European Union Regulatory Mapping

### 2.1 EU Artificial Intelligence Act (`Regulation (EU) 2024/1689`)

Clavis MCP is not an AI foundation model; it is a **context, tool-governance, human-oversight, and logging gateway** deployed by providers and deployers of AI-assisted engineering, legal, public-administration, and enterprise workflows.

| EU AI Act Provision | Statutory Requirement | Clavis MCP Control & Implementation | Evidence Artifact / Command |
| --- | --- | --- | --- |
| **Art. 4** (AI literacy) | Providers and deployers must ensure staff and agents operate AI tools within understood boundaries and role discipline. | `clavis export-rules` generates deterministic workspace rule files (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules/clavis.mdc`, `.github/copilot-instructions.md`, `.windsurfrules`) encoding scope boundaries, passive waiting, and budgeted recall discipline; `docs/SECTOR_PLAYBOOKS.md` provides role-specific operational playbooks. | `clavis export-rules --target agents-md` |
| **Art. 9** (Risk management system) | Iterative identification, estimation, and mitigation of foreseeable AI operational risks. | Fail-closed Iron Wall (`policy.py`, `runner.py`), bounded 16-step pipelines (`batch_context_pack`, `ai_pipeline`), token ceilings (`max_tokens`), and continuous posture verification via `clavis compliance assess` and `verify-policy`. | `clavis compliance assess --json` |
| **Art. 10** (Data and data governance) | Relevance, accuracy, privacy hygiene, and bias/staleness control over data fed to AI models. | Visibility-tier graph filtering (`PUBLIC_G2C`, `INTERNAL_G2G`), write-time memory hygiene gate (`check_memory_write_gate` blocking PII, Art. 9 sensitive categories, and off-domain noise), namespace isolation (`engineering` vs `business_private`), and SHA-256 source-file staleness flags. | `list_learnings`, `clavis tune` |
| **Art. 11** (Technical documentation) | Complete, up-to-date architectural and algorithmic specification prior to deployment. | Normative contracts in `SPEC.md`, module inventory in `docs/ARCHITECTURE_CATALOG.md`, dual SBOMs, and generated `ai_act_conformity` documentation pack. | `clavis compliance pack ai_act_conformity` |
| **Art. 12 & Art. 19** (Record-keeping & automatic logs) | Automatic lifetime event logging enabling traceability of risk situations and post-market monitoring, kept under appropriate retention. | Every tool call, resource read, prompt expansion, OAuth grant, worktree action, and redaction count is recorded in `audit.jsonl` with canonical SHA-256 chaining and RFC 6962 binary Merkle tree proofs; archival horizon governed by `compliance_policy.json` (`default_retention_years`). | `clavis audit --verify --json`, `clavis compliance archive-bundle --sign-key <seed.hex> --out archive-bundle.json` |
| **Art. 13** (Transparency to deployers) | Clear disclosure of capabilities, token estimators, accuracy boundaries, and operational constraints. | Explicit `Known limits` in `SPEC.md`, deterministic `ceil(len(text) / 4)` token accounting, transparent `ScrubReport` counts, and explicit physical air-gap boundaries. | `clavis://compliance/posture` |
| **Art. 14** (Human oversight) | Effective human-in-the-loop verification, ability to intervene, override, or abort before irreversible effects. | `clavis:run` is never granted by default over HTTP; interactive 8-digit terminal PIN or `clavis oauth approve` required; `worktree` mode isolates agent code edits on `clavis/<job_id>` branches until a human executes `apply` or `discard`; `read_only` mode fails on any SHA-256 file mutation. | `cli_result` (`worktree: "apply" \| "discard"`), `clavis oauth list-pending` |
| **Art. 15** (Accuracy, robustness & cybersecurity) | Resilience against errors, faults, prompt injection, and adversarial encoding evasion. | Checksum-backed detectors (`Luhn`, ISO 13616 `mod-97`, ISO 17442 `mod 97-10`) avoid false positives; 3-Layer Recursive Unbake defeats Base64/Hex/URL evasion; `shell=False` + prompt-injection guards block destructive commands; `SelfHealingWalDb` + `MedicEngine` + Blue/Green `DaemonSupervisor` (`:7625` / `:7626`) provide bounded self-healing. | `clavis maintain --auto`, `clavis doctor` |
| **Art. 26** (Obligations of deployers of high-risk AI systems) | Operate per instructions, assign human oversight, monitor operation, and retain logs under deployer control (`>= 6 months`). | Local `<CLAVIS_HOME>` custody keeps all logs on deployer-controlled storage; `compliance_policy.json` enforces `require_worktree_for_writes: true` and `default_retention_years` (`1–100`). | `clavis compliance verify-policy --json` |
| **Art. 27** (Fundamental Rights Impact Assessment — FRIA) | Public-law bodies and certain Annex III deployers must assess affected groups, process descriptions, duration/frequency, human oversight, and mitigation before first use. | Turnkey `fria_ai_act_art27` evidence pack and interactive MCP prompt `clavis-swedish-public-sector-review` pre-populate technical, oversight, and audit controls for DPO/legal sign-off. | `clavis compliance pack fria_ai_act_art27` |
| **Art. 50** (Transparency obligations for certain AI systems) | Machine-verifiable provenance and clear attribution of AI-assisted or harvested outputs. | `add_shared_learning` records `author` / `source_ai` and `source_sha256`; `gov_harvest_ckan` stamps W3C PROV-O SHA-256 provenance; `archive-bundle` seals outputs with Ed25519 signatures. | `gov_harvest_ckan`, `clavis compliance archive-bundle --sign-key <seed.hex> --out archive-bundle.json` |

---

### 2.2 General Data Protection Regulation — GDPR (`Regulation (EU) 2016/679`)

| GDPR Article / Chapter | Statutory Requirement | Clavis MCP Technical & Organisational Safeguard | Verification / Pack |
| --- | --- | --- | --- |
| **Art. 5(1)(a)–(f) & 5(2)** | Lawfulness, purpose limitation, data minimisation, accuracy, storage limitation, integrity/confidentiality, accountability. | Token-budgeted AST recall sends only the minimal `~500`-token code slice rather than whole repositories (`99.88%` corpus token reduction); SHA-256 file hashes flag stale learnings (`Art. 5(1)(d)`); zero-PII Merkle ledger demonstrates accountability (`Art. 5(2)`). | `clavis benchmark`, `clavis audit --verify` |
| **Art. 9** (Special categories of data) | Prohibition on processing health, medical, religious, political, union, ethnic, or sexual-orientation data unless strict exceptions apply. | Write-time memory gate (`firewall.py` `_ART9_RE`) rejects special-category clinical, diagnosis, religious, political, trade-union, ethnic, and sexual-orientation terms before persistence in `memory.db`. | `scrub_preview`, `add_shared_learning` |
| **Art. 15, 17 & 20** (Access, Erasure & Portability) | Data-subject rights to inspect stored records, obtain erasure without breaking audit integrity, and export in machine-readable formats. | `lessons.md` and SQLite/JSON stores use open formats (`Art. 15` & `Art. 20`). `run_gdpr_subject_control` (`clavis compliance verify-policy --subject-query / --erase-learning-id`) scans `memory.db` and `jobs/*.json`, deletes records physically with `PRAGMA wal_checkpoint(TRUNCATE)` + `VACUUM` (`Art. 17`), and prunes expired jobs. Because `audit.jsonl` stores zero PII (salted `cid_*` client digests + detector counts only), Merkle chain immutability never blocks Art. 17 erasure. | `clavis compliance pack gdpr_art15_17_subject` |
| **Art. 25** (Data protection by design & by default) | Privacy-preserving defaults without manual hardening. | Loopback bind (`127.0.0.1:7625`), `CLAVIS_STRICT_HOME_ACL=1`, read/write-only default HTTP scopes, mandatory 3-Layer Unbake scrubbing on all inputs and outputs, and random non-hardware installation IDs. | `clavis doctor`, `clavis://compliance/profiles` |
| **Art. 28** (Processor governance) | Strict control over sub-processors and processing instructions. | Local execution needs zero external SaaS vector databases; external adapters are disabled (`ADAPTERS = {}`) unless explicitly configured out-of-process; `allow_cloud_ai_https` and `allow_http_adapters` restrict outbound channels. | `federated_status`, `clavis compliance verify-policy` |
| **Art. 30** (Records of processing activities — RoPA) | Structured inventory of processing purposes, categories, recipients, transfers, retention, and Art. 32 controls. | Automated `ropa_gdpr_art30` generator introspects active transports, configured adapters, active detector packs, retention policy, and database inventories. | `clavis compliance pack ropa_gdpr_art30` |
| **Art. 32** (Security of processing) | State-of-the-art pseudonymisation, encryption in transit, access control, resilience, and regular testing. | TLS 1.3 minimum context (`create_tls13_context`), OAuth 2.1 PKCE `S256`, salted SHA-256 token digests (`hash_token`), constant-time comparisons (`hmac.compare_digest`), POSIX `0700`/`0600` & Windows `*SID` `icacls`, `SelfHealingWalDb` resilience, and RFC 6962 Merkle integrity. | `server_health`, `clavis maintain --auto` |
| **Art. 33 & Art. 34** (72-hour breach notification) | Notify supervisory authority (IMY in Sweden) within 72 hours of awareness where risk exists; document facts, effects, and remedial actions. | `clavis audit export --since <ISO>` and MCP prompt `clavis-incident-72h-readiness` reconstruct an exact, tamper-evident timeline of tool calls, `cid_*` client digests, worktree modes, and detector redaction counts, paired with step-by-step containment in [`RUNBOOK.md`](../RUNBOOK.md) §8. | `clavis audit export --since 2026-12-30T00:00:00Z` |
| **Art. 35** (Data Protection Impact Assessment — DPIA) | Systematic risk assessment prior to high-risk processing operations. | `dpia_gdpr_art35` pack and `clavis-swedish-public-sector-review` MCP prompt generate a structured threat/control matrix aligned with IMY and EDPB WP248 rev.01 criteria. | `clavis compliance pack dpia_gdpr_art35` |
| **Chapter V (Art. 44–49)** (International transfers) | Prevent unlawful third-country personal-data transfers (Schrems II technical supplementary measures). | Local SQLite residency keeps indexes and learnings on-premise; `CLAVIS_AIRGAP=1` blocks all WAN traffic; when cloud connectors are authorised, bidirectional 3-Layer Unbake + `23` detectors + sector packs strip identifiers locally prior to egress. | `clavis compliance pack osl_esam_sovereignty` |

---

### 2.3 NIS2 Directive (`Directive (EU) 2022/2555`)

Essential and important entities under NIS2 must implement proportionate technical, operational, and organisational measures (**Art. 21(2)(a)–(j)**) and meet staged incident reporting (**Art. 23**):

- **Art. 21(2)(a) Risk analysis & information system security policies:** Declarative `<CLAVIS_HOME>/compliance_policy.json` validated fail-closed via `clavis compliance verify-policy`.
- **Art. 21(2)(b) Incident handling & Art. 23 reporting (24h early warning / 72h notification / 1-month final report):** `audit.jsonl` provides cryptographic timestamps, RFC 6962 inclusion proofs (`AuditLedger.prove_inclusion`), and zero-PII event summaries packaged by `clavis compliance pack nis2_cra_cyber`.
- **Art. 21(2)(c) Business continuity, backup & crisis management:** Online SQLite backup workflow (`sqlite3.Connection.backup` in `RUNBOOK.md` §4.2), Blue/Green `DaemonSupervisor` staging validation (`:7626` -> `:7625`) with `<2s` `clavis daemon rollback`, and `MedicEngine` WAL self-healing.
- **Art. 21(2)(d) Supply-chain security:** Zero third-party runtime packages (`dependencies = []`), eliminating transitive PyPI dependency hijacking and typosquatting across the entire MCP runtime.
- **Art. 21(2)(e) & (f) Secure development, vulnerability handling & effectiveness assessment:** Coordinated private disclosure in [`SECURITY.md`](../SECURITY.md), clean-room AST release sanitizer (`scripts/release_sanitizer.py`), and deterministic assessment (`clavis compliance assess`).
- **Art. 21(2)(h), (i) & (j) Cryptography, human-resources access hygiene & authentication:** TLS 1.3 contexts, RFC 8032 Ed25519 signatures, single-user OS ACLs, OAuth 2.1 PKCE `S256` with rotating refresh tokens (replay revokes the token family), and explicit PIN / local owner CLI approval.

---

### 2.4 Cyber Resilience Act — CRA (`Regulation (EU) 2024/2847`)

For products with digital elements (Annex I secure-by-default and vulnerability-handling requirements):

1. **Dual Machine-Readable SBOMs (`SPDX-2.3` + `CycloneDX 1.6`):**
   - `clavis sbom` / MCP tool `sbom_verify` / resource `clavis://compliance/sbom` emits an `SPDX-2.3` JSON document (`application/spdx+json`).
   - `clavis compliance sbom-cyclonedx` / resource `clavis://compliance/sbom-cyclonedx` emits a `CycloneDX 1.6` JSON document (`application/vnd.cyclonedx+json`, `specVersion: "1.6"`) containing SHA-256 hashes of every Python module in `src/clavis_mcp/`, stdlib import inventory verified against `sys.stdlib_module_names`, and `zero_third_party_verified: true`.
2. **Embedded CISA SSVC Decision Posture:**
   - `sbom-cyclonedx` includes `vulnerabilities: []` (zero third-party components) alongside US CISA **SSVC** (Stakeholder-Specific Vulnerability Categorization: `TRACK`, `TRACK_STAR`, `ATTEND`, `ACT`) triage metadata (`clavis:ssvc_decision`) implemented in `govtech_core.py` and `compliance.py`.
3. **Secure by Default (CRA Annex I Part I):** Loopback bind, zero default open WAN ports, no default passwords (ephemeral 8-digit CSPRNG PIN per boot unless explicitly configured), atomic private file writes, and coordinated vulnerability disclosure (`SECURITY.md`).

---

### 2.5 Digital Operational Resilience Act — DORA (`Regulation (EU) 2022/2554`)

Financial entities and ICT service providers operating under DORA benefit from five concrete controls:

- **ICT Risk Management (Ch. II, Art. 5–16):** Fail-closed Iron Wall execution (`read_only` SHA-256 tree verification and `worktree` isolation), bounded memory/payload caps (`4 MiB` HTTP body cap, `64 KiB` Unbake cap, `16`-step pipeline ceiling), and autonomic `MedicEngine` recovery with a bounded circuit breaker.
- **ICT-Related Incident Classification & Evidence (Ch. III, Art. 17–23):** Tamper-evident `audit.jsonl` Merkle proofs and job execution receipts (`jobs/<job_id>.json`).
- **Digital Operational Resilience Testing (Ch. IV, Art. 24–27):** Staging-slot health verification (`clavis maintain --auto`) and deterministic clean-room verification gates.
- **ICT Third-Party Risk & Register of Information (Ch. V, Art. 28–30):** Zero third-party Python dependencies dramatically shrink the ICT sub-dependency surface, while CycloneDX 1.6 SBOMs populate ICT asset registers.
- **Built-In ISO 17442 `LEI` Firewall Detector:** `firewall.py` includes a first-class `LEI` (Legal Entity Identifier) detector validating 20-character alphanumeric entity codes with ISO/IEC 7064 `mod 97-10` check digits (for example, synthetic masked form `549300XXXXXXXXXXXX00`), preventing confidential counterparty LEIs in financial contracts or transaction payloads from leaking into AI prompts.

---

### 2.6 eIDAS 2.0 (`Regulation (EU) 2024/1183` amending `910/2014`) & RFC 8032 Ed25519 Seals

`src/clavis_mcp/security.py` implements complete, deterministic **RFC 8032 Ed25519** asymmetric cryptography over $\mathbb{F}_{2^{255}-19}$ using pure Python standard-library big-integer arithmetic and `hashlib.sha512`:

- `ed25519_public_key(seed_bytes: bytes) -> bytes`: Derives the compressed 32-byte Ed25519 public key from a 32-byte private seed (SHA-512 digest, scalar clamping, and Edwards base-point scalar multiplication).
- `ed25519_sign(seed_bytes: bytes, message: bytes) -> bytes`: Computes a deterministic 64-byte RFC 8032 signature (`R || S`) without requiring an external CSPRNG during signing or any third-party C library.
- `ed25519_verify(pub_bytes: bytes, message: bytes, sig_bytes: bytes) -> bool`: Verifies 64-byte Ed25519 signatures against 32-byte public keys.

**Regulatory scope under eIDAS 2.0:**
- Supports tamper-evident **electronic seals and advanced integrity attestations** (`--sign-key` on `clavis compliance archive-bundle`) binding the signer's public key fingerprint, UTC timestamp, canonical payload SHA-256 digest, and RFC 6962 Merkle root.
- **Honest statutory boundary:** Where a specific EU or national procedure legally requires a *Qualified Electronic Signature (QES)* or *Qualified Electronic Seal (QSeal)* under eIDAS Art. 25 / Art. 35, the archive JSON bundle produced by `clavis compliance archive-bundle` must additionally be counter-signed using an accredited Qualified Trust Service Provider (QTSP) and Qualified Signature/Seal Creation Device (QSCD).

---

### 2.7 Sovereign & Commercial Licensing (`LicenseRef-Clavis-Sovereign-Dual-1.0` & `EUPL-1.2` Interoperability)

- Clavis MCP is distributed exclusively by `BiscuitMandatory` under **Clavis MCP Sovereign & Commercial Dual License v1.0** (`LicenseRef-Clavis-Sovereign-Dual-1.0`, [`LICENSE`](../LICENSE), [`NOTICE`](../NOTICE)). Local single-workstation loopback/stdio evaluation (`community-eval`) runs without a key; commercial production/WAN/federation (`commercial-pro`) and regulated EU/Swedish sector profiles, packs, and statutory archive sealing (`enterprise-gov`) require a signed RFC 8032 Ed25519 `CLV1.*` license certificate verified offline against the pinned creator public key.
- External MCP adapters (`adapters.py`) execute strictly **out-of-process over JSON-RPC 2.0** (`stdio` or `HTTP`), preserving clean license separation when an organisation connects copyleft (`GPL` / `AGPL` / `EUPL-1.2`) internal tools.
- `govtech_core.py` also includes OGDL4M / EUPL-1.2 open-government dataset licence compatibility and provenance helpers for public-data mashups.

---

## 3. Part B — Swedish National Legislation Mapping

### 3.1 Dataskyddslagen (`2018:218`) 3 kap. 10 § & IMY

Under **Lag (`2018:218`) med kompletterande bestämmelser till EU:s dataskyddsförordning (Dataskyddslagen) 3 kap. 10 §**, Swedish personal identity numbers (`personnummer`) and coordination numbers (`samordningsnummer`) may only be processed without consent when clearly justified with regard to the purpose of the processing, the importance of secure identification, or another significant reason.

Clavis MCP enforces this statutory restriction by default:
1. **`SE_PERSONNUMMER` Luhn + coordination-number detector (`firewall.py`):** Validates 10- and 12-digit `YYYYMMDD-XXXX` / `YYMMDD-XXXX` / `YYMMDD+XXXX` strings, including `samordningsnummer` (`day + 60`, values `61–91`), via exact date-range and Luhn (`mod 10`) checks, replacing matches with `[REDACTED:SE_PERSONNUMMER]`.
2. **3-Layer Recursive Unbake:** Intercepts `personnummer` obfuscated inside Base64, Hex, or URL-encoded query parameters (`[REDACTED:ENCODED_SE_PERSONNUMMER]`).
3. **Write-time shared memory block:** `_PII_BLOCK_KINDS` prevents `personnummer` or `samordningsnummer` from being persisted into `memory.db` / `lessons.md`.
4. **IMY (Integritetsskyddsmyndigheten) DPIA & supervisory readiness:** `dpia_gdpr_art35` structures risk assessments following IMY's DPIA checklist, and `audit.jsonl` documents preventive redaction counts without retaining the underlying numbers.

---

### 3.2 Offentlighets- och sekretesslagen — OSL (`2009:400`), `TF 2 kap.` & eSam Cloud Sovereignty

Swedish public authorities (`myndigheter`, municipalities, regions, and municipal companies under OSL `2 kap. 3 §`) operate under the constitutional principle of public access to official documents (**Tryckfrihetsförordningen `TF 2 kap.`**) alongside statutory secrecy obligations (**Offentlighets- och sekretesslagen `2009:400`**) and **eSam's** legal guidance on cloud services and third-country disclosure (`röjandebegreppet` when subject to foreign extraterritorial statutes such as the US CLOUD Act / FISA 702).

Clavis MCP addresses both halves of this constitutional balance:
- **Preventing unlawful disclosure (`röjande` under OSL):**
  - Default loopback execution (`127.0.0.1:7625`) and optional `CLAVIS_AIRGAP=1` keep source code, property graphs, and learnings strictly on agency-controlled storage.
  - Enabling the `statlig` firewall pack (`CLAVIS_FIREWALL_PACKS=statlig`) adds public-administration detectors (agency diary numbers `diarienummer`, case references, property designations, and secrecy headers) alongside the 23 built-in detectors.
  - Visibility tiers (`PUBLIC_G2C` vs `INTERNAL_G2G`) prevent internal agency nodes from surfacing to public-tier callers.
- **Facilitating `allmän handling` transparency (`TF 2 kap.`):**
  - Because `audit.jsonl` and `clavis compliance pack` outputs contain **zero PII and zero secret values** (only timestamps, tool names, salted digests, detector kind counts, and Merkle hashes), an authority can disclose operational AI governance logs upon public-record request without extensive manual black-lining of personal data.
  - Evaluated via `clavis compliance pack osl_esam_sovereignty` and MCP prompt `clavis-swedish-public-sector-review`.

---

### 3.3 Säkerhetsskyddslagen (`2018:585`) & Säkerhetsskyddsförordningen (`2021:955`)

Organisations conducting security-sensitive activities (*säkerhetskänslig verksamhet*) under **Säkerhetsskyddslagen (`2018:585`)** and **Säkerhetsskyddsförordningen (`2021:955`)** can activate the **`sakerhetsskydd_airgap`** governance profile (`CLAVIS_COMPLIANCE_PROFILE=sakerhetsskydd_airgap`, `CLAVIS_AIRGAP=1`):

- **Technical software lockdown enforced by `sakerhetsskydd_airgap`:**
  - Forces `air_gap_enforced: true` and refuses non-loopback `CLAVIS_HOST` bindings or `CLAVIS_PUBLIC_URL` WAN exposure.
  - Disables outbound network paths (`clavis relay`, `gov_harvest_ckan`, external HTTP adapters, peer mesh sync, and cloud AI HTTPS transports).
  - Enables all `23` built-in detectors plus all `3` sector detector packs (`statlig`, `juridik`, `foretag`).
  - Requires strict single-user OS ACLs (`CLAVIS_STRICT_HOME_ACL=1`), `require_worktree_for_writes: true`, AST-verified zero-dependency SBOMs, and Ed25519-verifiable offline archive bundles.

> **MANDATORY LEGAL BOUNDARY (ACCREDITED PHYSICAL ISOLATION REQUIRED):**
> Clavis MCP's `sakerhetsskydd_airgap` profile and `CLAVIS_AIRGAP=1` enforce **application-layer offline isolation and data hygiene only**. Software flags alone **are NOT an accredited security control for processing classified information (*säkerhetsskyddsklassificerade uppgifter*: *Begränsat hemlig*, *Konfidentiell*, *Hemlig*, *Kvalificerat hemlig*)**. Handling classified information under **Säkerhetsskyddslagen (`2018:585`)** and **Säkerhetsskyddsförordningen (`2021:955`)** legally requires a formal protective security analysis (*säkerhetsskyddsanalys*), **accredited physical air-gap isolation** (*fysiskt separerade informationssystem*), signals protection (*RÖS / TEMPEST* where applicable), cryptographic systems approved by **Försvarsmakten (MUST)**, security-vetted personnel (*säkerhetsprövning* 3 kap.), and regulatory supervision by **Säkerhetspolisen / Försvarsmakten** or the designated supervisory authority.

---

### 3.4 Förvaltningslagen (`2017:900`)

When AI tools assist public-sector software development, case-handling rule engines, or administrative analysis, **Förvaltningslagen (`2017:900`)** requires legality, objectivity, and proportionality (**5 §**), service and accessibility (**6–7 §§**), documentation of material submitted or added to a matter (**27 §**), clear reasoning for decisions (**32 §**), and accountable human decision-making:

- **Exact line-level provenance:** `recall_project`, `get_symbol_body`, and `find_references` cite exact relative file paths, line spans, and SHA-256 hashes so human officials can verify primary statutory/business-rule code rather than trusting ungrounded LLM summaries.
- **Mandatory human decision gate:** `worktree` isolation ensures no AI agent modifies production rules without a responsible official inspecting the Git diff and executing `apply`.
- **Traceable audit trail:** `audit.jsonl` records every context retrieval and command execution with RFC 6962 Merkle integrity.

---

### 3.5 Arkivlagen (`1990:782`) & Riksarkivets föreskrifter (`RA-FS`)

Under **Arkivlagen (`1990:782` 3–6 §§)** and **Riksarkivets föreskrifter (`RA-FS 2009:1` & `RA-FS 2009:2`)** on electronic records (*elektroniska handlingar*), public authorities must ensure long-term readability, technology independence, complete system documentation, and verifiable integrity:

- **Open, self-describing archival formats:** All durable Clavis records export as UTF-8 `JSON`, `JSONL` (`audit.jsonl`), `Markdown` (`lessons.md`), `SPDX-2.3`, and `CycloneDX 1.6`, free of proprietary binary serialization.
- **`clavis compliance archive-bundle` & `bfl_arkiv_rafs` pack:** Packages the Merkle-verified audit ledger, RFC 6962 `head_inclusion_proof`, SPDX verification code, W3C PROV-O provenance, 7-year `retain_until` metadata, canonical `payload_sha256`, and an optional pure-stdlib RFC 8032 Ed25519 signature (`ed25519_sign`) + public key (`ed25519_public_key`) into a canonical UTF-8 JSON archive bundle ready for transfer to an e-archive (*e-arkiv* / OAIS SIP workflow).

---

### 3.6 Cybersäkerhetslagen & MSB Incident Readiness

Sweden's national transposition of NIS2 (**Cybersäkerhetslagen**) and **MSB** (*Myndigheten för samhällsskydd och beredskap* / CERT-SE) regulations on systematic information security (*MSBFS*) require structured asset inventories, access control, log integrity, and rapid incident reporting:

- `clavis compliance pack nis2_cra_cyber` compiles live asset/SBOM verification, OAuth 2.1 access-control settings, OS ACL verification (`CLAVIS_STRICT_HOME_ACL=1`), and Merkle-verified event counts formatted to support MSB / CERT-SE 24-hour early warnings and 72-hour notifications.

---

### 3.7 Advokatsamfundet `VRGA` (`§§ 2.2`, `3`) & Rättegångsbalken (`RB 36 kap. 5 §`)

Members of the Swedish Bar Association (*Sveriges advokatsamfund*) and legal teams operate under:
- **VRGA § 2.2 (Tystnadsplikt och diskretionsplikt):** Strict duty of confidentiality and discretion covering everything learned in professional practice.
- **Rättegångsbalken `RB 36 kap. 5 §` (Frågeförbud / beslagsförbud `RB 27:2`):** Statutory privilege protecting attorney-client communications and work product from compulsory disclosure.
- **VRGA § 3 (Intressekonflikter / Jäv):** Mandatory prevention of cross-contamination (*Chinese Walls*) between concurrent or adverse client mandates.

Clavis MCP enforces legal confidentiality through the **`juridik_advokat`** profile:
1. **Chinese Wall Matter Isolation (`CLAVIS_ACTIVE_MATTER` / `active_matter`):** Binds the active workstation or gateway session to an explicit client-matter identifier (for example `MATTER-2026-042`), partitioning shared memory queries, tags, and compliance audit receipts so context from Matter A cannot bleed into Matter B.
2. **`juridik` Sector Detector Pack (`CLAVIS_FIREWALL_PACKS=juridik`):** Redacts Swedish court docket numbers (`målnummer` across `T`, `B`, `Ö`, `FT`, `Ä`), client/matter codes, prosecutor/police `K`-numbers, and privilege headers alongside `SE_PERSONNUMMER`, `SE_ORG_NUMBER`, `LEI`, `IBAN`, and `EMAIL`.
3. **Verification & Evidence:** `clavis compliance pack advokat_matter_isolation` and MCP prompt `clavis-legal-matter-review` verify matter isolation and emit a SHA-256 manifested receipt without exposing client names or facts.

---

### 3.8 Bokföringslagen (`1999:1078` 7 kap.)

Under **Bokföringslagen (`1999:1078` 7 kap. 1–2 §§)** and **BFNAR 2013:2**, accounting records (*räkenskapsinformation*), system documentation (*systemdokumentation*), and processing history (*behandlingshistorik*) must be stored in an orderly, enduring, and immutable manner in Sweden for **at least 7 years** after the end of the calendar year in which the financial year closed:

- **7-year archival policy (`default_retention_years: 7`):** Enforced in `foretag_enterprise` and `bfl_arkiv_rafs`.
- **Financial & VAT detector suite:** Built-in `SE_VAT_NUMBER` (`SE55XXXX-XXXX01` pattern with Luhn check on the embedded 10-digit organisation number), `SE_ORG_NUMBER`, `LEI` (`549300XXXXXXXXXXXX00` ISO 17442 mod 97-10), `IBAN` (ISO 13616 mod-97), `SE_BANKGIRO`, `SE_PLUSGIRO`, and `PAYMENT_CARD`, complemented by the `foretag` pack (SIE4 verification headers, OCR payment references, BAS ledger markers).
- **Namespace separation:** Non-PII business/accounting compliance rules stored via `add_shared_learning` are automatically routed by `classify_learning_write` into `namespace='business_private'`, keeping them isolated from general `engineering` recall and `lessons.md`.
- **Immutable 7-year bundle:** `clavis compliance archive-bundle --retention-years 7 --sign-key <seed.hex> --out enterprise-bfl-7yr.json` produces SHA-256 + RFC 6962 Merkle + RFC 8032 Ed25519 sealed system and audit documentation.

---

### 3.9 Lag (`2018:558`) om företagshemligheter (`FHL`)

Under **2 § Lag (`2018:558`) om företagshemligheter (FHL)** (transposing EU Trade Secrets Directive `2016/943`), information qualifies for statutory trade-secret protection only if the holder has taken **reasonable measures (*rimliga åtgärder*)** to keep it secret.

Deploying Clavis MCP provides concrete, auditable *rimliga åtgärder* over proprietary source code and architecture:
- Single-user filesystem ACLs (`0700`/`0600` on POSIX, runtime `*SID` `icacls` on Windows via `CLAVIS_STRICT_HOME_ACL=1`).
- Configurable Iron Wall `<CLAVIS_HOME>/iron_wall.json` (`forbidden_paths`, `protected_names`, `protected_ports`) blocking unauthorised repository or directory traversal.
- Monotonic visibility tiers (`PUBLIC_G2C` vs `INTERNAL_G2G`) and token-budgeted snippet delivery (`~500` tokens instead of full-repository dumps).
- OAuth 2.1 PKCE `S256` authentication with PIN / local owner approval and Merkle-chained access logs (`audit.jsonl`) proving who accessed which tool and when.

---

### 3.10 Lagen om offentlig upphandling — LOU (`2016:1145`) & DIGG Offentlig kod

Contracting authorities procuring or adopting AI developer infrastructure under **LOU (`2016:1145` 9 kap.)** and **DIGG's** (*Myndigheten för digital förvaltning*) *Programvara med öppen källkod / Offentlig kod* guidelines require vendor neutrality, open standards, and transparent metadata:

- **Bilingual `publiccode.yml` v0.4 (`en` & `sv`):** Repository root [`publiccode.yml`](../publiccode.yml) declares `localisationReady: true` and `availableLanguages: [en, sv]`, ready for harvesting by European and Swedish public-software catalogues.
- **Zero vendor lock-in & direct creator licensing:** `LicenseRef-Clavis-Sovereign-Dual-1.0` direct Ed25519 license verification, open MCP `2025-06-18` JSON-RPC 2.0 wire protocol, standard SQLite/JSON/Markdown storage, and `0` third-party dependencies.
- **Procurement readiness pack:** `clavis compliance pack lou_procurement` generates a turnkey LOU / DIGG technical conformance dossier.

---

### 3.11 DOS-lagen (`2018:1937`) & Lag (`2023:254`) om vissa produkters och tjänsters tillgänglighet

Both **Lag (`2018:1937`) om tillgänglighet till digital offentlig service (DOS-lagen)** and **Lag (`2023:254`) om vissa produkters och tjänsters tillgänglighet** (European Accessibility Act) mandate conformance with **EN 301 549 / WCAG 2.1 & 2.2 Level AA**:

- Clavis MCP's web documentation and Regulatory Trust Center (`site/public/index.html`, `docs.html`, `security.html`, `compliance.html`) enforce semantic HTML5 landmarks, logical heading hierarchies, keyboard-scrollable responsive tables (`tabindex="0"`, `role="region"`, `<caption id="...">`, `<th scope="col|row">`), WAI-ARIA keyboard tablists, `>= 24x24` CSS px interactive targets (`WCAG 2.2 SC 2.5.8`), `prefers-reduced-motion` respect, high-contrast `light-dark()` colour tokens, polite screen-reader live announcements (`#live`), and strict CSP (`default-src 'none'; script-src 'self'; style-src 'self'`) verified automatically via `node site/verify.mjs` and headless Chrome `node site/browser-check.mjs`.

---

### 3.12 Öppna data-lagen (`2022:818`) & High-Value Datasets (`HVDi`)

Under **Lag (`2022:818`) om den offentliga sektorns tillgängliggörande av data (Öppna data-lagen)** (implementing EU Directive `2019/1024` and High-Value Datasets Implementing Regulation `(EU) 2023/138`), Clavis MCP includes:

- **`gov_harvest_ckan` (`govtech_core.py`):** An IP-pinned, SSRF-hardened HTTPS CKAN / DCAT-AP-SE metadata harvester blocking loopback, RFC 1918, link-local, CGNAT, and cloud-metadata IPs, refusing HTTP redirects, scrubbing harvested text through the 3-Layer Unbake firewall, and stamping W3C PROV-O SHA-256 provenance plus HVDi / licence metadata.

---

## 4. Part C — Policy Schema, Profiles, Detectors, Packs & CLI Reference

### 4.1 `<CLAVIS_HOME>/compliance_policy.json` Schema

Organisations can declare an enforceable governance baseline in `<CLAVIS_HOME>/compliance_policy.json` (permissions `0600` on POSIX / single-user `*SID` ACL on Windows). Environment variables (`CLAVIS_COMPLIANCE_PROFILE`, `CLAVIS_ACTIVE_MATTER`, `CLAVIS_AIRGAP`, `CLAVIS_FIREWALL_PACKS`) layer cleanly on top of the file; any unknown top-level key, invalid type, or violated profile invariant **fails closed** during `load_compliance_policy` and `clavis compliance verify-policy`.

#### Annotated Example (`<CLAVIS_HOME>/compliance_policy.json`)

Render a canonical policy file directly via `clavis compliance verify-policy --profile statlig_myndighet --write-template ~/.clavis/compliance_policy.json`:

```json
{
  "schema_version": 1,
  "profile_id": "statlig_myndighet",
  "organization_name": "Exempelmyndigheten",
  "system_name": "Clavis MCP Deployment",
  "air_gap_enforced": false,
  "allow_external_ckan": true,
  "allow_http_adapters": false,
  "allow_peer_mesh": false,
  "allow_cloud_ai_https": false,
  "require_worktree_for_writes": true,
  "matter_isolation_required": false,
  "active_matter": "",
  "detector_packs": ["statlig"],
  "default_retention_years": 10,
  "job_retention_days": 30,
  "max_visibility": "INTERNAL_G2G"
}
```

#### Schema Field Reference

| Field | Type | Required | Constraints & Fail-Closed Semantics |
| --- | --- | --- | --- |
| `schema_version` | `integer` | No | When present, must equal integer `1`. |
| `profile_id` | `string` | No | One of `"statlig_myndighet"`, `"juridik_advokat"`, `"foretag_enterprise"`, `"sakerhetsskydd_airgap"`. |
| `organization_name` | `string` | No | Non-PII controller / organisation display name. |
| `system_name` | `string` | No | Deployment display name included in packs and assessments. |
| `air_gap_enforced` | `boolean` | No | When `true` (or `CLAVIS_AIRGAP=1`), overrides external flags to `false` and blocks non-loopback Gateway/Edge binds, `clavis relay`, `gov_harvest_ckan`, external adapters, peer mesh, and cloud AI HTTPS transports. |
| `allow_external_ckan` | `boolean` | No | Enables or disables `gov_harvest_ckan` (forced `false` under `air_gap_enforced`). |
| `allow_http_adapters` | `boolean` | No | Enables or disables out-of-process adapters and `probe=True` checks. |
| `allow_peer_mesh` | `boolean` | No | Enables or disables Dual-PC remote `target_pc` dispatch and `sync_peer_memory`. |
| `allow_cloud_ai_https` | `boolean` | No | Enables or disables HTTPS cloud AI transports in `AiHub`. |
| `require_worktree_for_writes` | `boolean` | No | When `true`, blocks `mode="direct"` on `cli_run`, `ai_delegate`, and `ai_pipeline`. |
| `matter_isolation_required` | `boolean` | No | When `true` (default for `juridik_advokat`), requires non-empty `active_matter` and enforces Chinese Wall isolation across tools, `cwd`, `SessionDeltaCache`, and MCP resources. |
| `active_matter` | `string` | No | Active client/docket identifier (also set via `CLAVIS_ACTIVE_MATTER`). Required non-empty when `matter_isolation_required: true`. |
| `detector_packs` | `array<string>` | No | Subset of `["statlig", "juridik", "foretag"]` merged with `CLAVIS_FIREWALL_PACKS`. Unknown pack names fail closed. |
| `default_retention_years` | `integer` | No | Archive retention horizon (`1–100`; default `10` for public/legal/airgap, `7` for `foretag_enterprise` under Bokföringslagen 7 kap.). |
| `job_retention_days` | `integer` | No | CLI job retention window (`1–3650` days) enforced by `run_gdpr_subject_control(enforce_retention=True)`. |
| `max_visibility` | `string` | No | `"PUBLIC_G2C"`, `"INTERNAL_G2G"`, or the highest configured tier in `VISIBILITY_RANK`. |

---

### 4.2 The 4 Regulatory Governance Profiles

| Profile ID | Target Sector | Default Sector Packs | Air-Gap / Transport Posture | Mandatory Invariants & Primary Statutes |
| --- | --- | --- | --- | --- |
| `statlig_myndighet` | Government agencies, municipalities, regions, public bodies | `["statlig"]` | `allow_external_ckan: true`, `allow_http_adapters: false`, `allow_peer_mesh: false`, `allow_cloud_ai_https: false` | `default_retention_years: 10`, `job_retention_days: 30`, `require_worktree_for_writes: true`, `max_visibility: INTERNAL_G2G`, zero-PII Merkle audit. *OSL 2009:400, TF 2 kap., eSam, Dataskyddslagen 2018:218, Förvaltningslagen 2017:900, Arkivlagen 1990:782 / RA-FS, LOU 2016:1145, DOS-lagen, EU AI Act Art. 26/27, NIS2.* |
| `juridik_advokat` | Law firms, courts, legal aid, corporate counsel | `["juridik"]` | `allow_external_ckan: false`, `allow_http_adapters: false`, `allow_peer_mesh: false`, `allow_cloud_ai_https: false` | `matter_isolation_required: true` with non-empty `active_matter` (`CLAVIS_ACTIVE_MATTER`) enforcing Chinese Wall isolation across tools, `cwd`, resources, and `SessionDeltaCache`, `default_retention_years: 10`, `job_retention_days: 14`. *Advokatsamfundet VRGA §§ 2.2 & 3, RB 36:5, GDPR Art. 9/28/32, EU AI Act Art. 14/26.* |
| `foretag_enterprise` | Enterprises, accounting firms, fintech/DORA & B2B SaaS | `["foretag"]` | `allow_external_ckan: true`, `allow_http_adapters: true`, `allow_peer_mesh: true`, `allow_cloud_ai_https: true` (always scrubbed) | `default_retention_years: 7`, `job_retention_days: 30`, `require_worktree_for_writes: true`, `LEI` & `SE_VAT_NUMBER` active, `business_private` namespace isolation, dual `SPDX-2.3` + `CycloneDX 1.6` SBOMs. *Bokföringslagen 1999:1078 7 kap., FHL 2018:558, GDPR, DORA 2022/2554, CRA 2024/2847, NIS2.* |
| `sakerhetsskydd_airgap` | High-security isolated R&D, critical infrastructure, defence-adjacent enclaves | `["statlig", "juridik", "foretag"]` | **`air_gap_enforced: true` mandatory** (`CLAVIS_AIRGAP=1`); `127.0.0.1` / `stdio` only; zero WAN egress | Blocks non-loopback binds, relays, HTTP adapters, peer mesh, CKAN network calls, and cloud HTTPS APIs; `default_retention_years: 10`, `job_retention_days: 7`, `max_visibility: PUBLIC_G2C`, offline Ed25519 verification. *Säkerhetsskyddslagen 2018:585 & 2021:955 (subject to mandatory accredited physical air-gap boundary), NIS2, CRA.* |

---

### 4.3 Firewall Coverage: 23 Built-In Detectors + 3 Sector Packs

#### Built-In Detectors (`23` active by default in `firewall.py`)

| Category | Count | Detector Kinds & Validation Mechanics |
| --- | --- | --- |
| **Credentials & Cryptographic Keys** | `12` | `PRIVATE_KEY` (PEM/PGP blocks), `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GOOGLE_API_KEY`, `GITHUB_TOKEN`, `XAI_API_KEY`, `AWS_ACCESS_KEY_ID`, `SLACK_TOKEN`, `CLAVIS_TOKEN`, `CLAVIS_LICENSE_KEY`, `JWT`, `BEARER_TOKEN` |
| **Financial & Corporate Identifiers** | `6` | `IBAN` (ISO 13616 `mod-97`), `SE_BANKGIRO` (Luhn), `SE_PLUSGIRO` (Luhn), `PAYMENT_CARD` (13–19 digit Luhn), **`LEI`** (ISO 17442 20-char alphanumeric with ISO/IEC 7064 `mod 97-10`, e.g. masked `549300XXXXXXXXXXXX00`), **`SE_VAT_NUMBER`** (`SE` + Luhn-validated 10-digit org number + `01`, e.g. masked `SE55XXXX-XXXX01`) |
| **Personal & Contact Identifiers** | `5` | `SE_PERSONNUMMER` (10/12-digit personal & coordination numbers `day + 60`, Luhn), `SE_ORG_NUMBER` (Swedish organisation numbers, middle pair `>= 20`, Luhn), `SE_PHONE` (`+46` / `0046` / `07x` mobile & area-code landlines), `CA_SIN` (Luhn), `EMAIL` |

All `23` built-in detectors execute on both surface strings and up to `3` recursive layers of `Base64`, `URL-safe Base64`, `Hex`, and `URL percent-encoding` (`unbake_text`, bounded to `64 KiB`).

#### Optional Sector Detector Packs (`CLAVIS_FIREWALL_PACKS` / `detector_packs`)

| Pack ID | Domain | Additional Identifiers Redacted |
| --- | --- | --- |
| `statlig` | Swedish Public Administration | Agency diary & registration numbers (`diarienummer`, e.g. `Dnr`), administrative case tokens, Swedish property unit designations (`fastighetsbeteckning`), and statutory secrecy markers (`OSL`-headers). |
| `juridik` | Judiciary & Bar Practice | Swedish court docket numbers (`målnummer` across `T`, `B`, `Ö`, `FT`, `Ä`), law-firm client/matter codes, prosecution/police `K`-docket numbers, and legal privilege / conflict-check headers. |
| `foretag` | Enterprise, Accounting & Trade Secrets | `SIE4` `#VER` / `#ORGNR` voucher headers, Swedish OCR payment references, BAS ledger account annotations, and confidential board / FHL (`2018:558`) trade-secret markers. |

---

### 4.4 The 10 Compliance Evidence Packs

Every pack generated by `clavis compliance pack <pack_type>` (or read via `clavis://compliance/pack/{pack_type}`) contains **zero raw PII and zero secrets** and links live runtime state (Merkle root, SBOM digest, detector inventory, ACL status, active profile):

| # | Pack ID | Primary Legal Basis | Generated Contents |
| --- | --- | --- | --- |
| 1 | `ropa_gdpr_art30` | GDPR Art. 30 | Record of Processing Activities: controller metadata, local SQLite processing inventory, categories of data, active detector counts, retention periods, and Art. 32 technical measures. |
| 2 | `dpia_gdpr_art35` | GDPR Art. 35 & Dataskyddslagen 3:10 / IMY | Data Protection Impact Assessment: necessity & proportionality analysis, threat-to-control matrix (3-Layer Unbake, memory hygiene gate, OS ACLs), and residual risk summary. |
| 3 | `fria_ai_act_art27` | EU AI Act (`2024/1689`) Art. 27 & Art. 4 | Fundamental Rights Impact Assessment for public-law bodies and Annex III deployers: affected groups, human-oversight gates (`worktree`, PIN consent), literacy rules, and logging proofs. |
| 4 | `ai_act_conformity` | EU AI Act Art. 9–15, 19, 26, 50 | Technical Documentation & Deployer Conformity dossier: risk management, data governance, RFC 6962 log verification, accuracy/resilience (`MedicEngine`), and transparency posture. |
| 5 | `osl_esam_sovereignty` | OSL (`2009:400`), `TF 2 kap.`, eSam & GDPR Ch. V | Swedish Secrecy & Cloud Sovereignty report: loopback/air-gap bind verification, outbound connection inventory, third-country transfer prevention, and `allmän handling` log safety. |
| 6 | `nis2_cra_cyber` | NIS2 (`2022/2555` Art. 21/23), Cybersäkerhetslagen/MSB & CRA (`2024/2847`) | Cybersecurity & Supply-Chain pack: dual `SPDX-2.3` + `CycloneDX 1.6` SBOM hashes, VEX / CISA SSVC zero-dependency attestation, incident timeline metrics, and backup/rollback readiness. |
| 7 | `advokat_matter_isolation` | Advokatsamfundet `VRGA` §§ 2.2/3 & `RB 36:5` | Legal Confidentiality & Chinese Wall pack: active `active_matter` boundary check, `juridik` detector pack attestation, cross-matter isolation check, and per-matter Merkle log digest. |
| 8 | `bfl_arkiv_rafs` | Bokföringslagen (`1999:1078` 7 kap.) & Arkivlagen (`1990:782`) / `RA-FS` | Accounting & Long-Term Archival pack: 7-year retention verification, open-format compliance (`JSON`/`JSONL`/`Markdown`), system documentation summary, and SHA-256 + Merkle + Ed25519 seal metadata. |
| 9 | `lou_procurement` | LOU (`2016:1145`), DIGG Offentlig kod & DOS-lagen / Lag `2023:254` | Public Procurement Readiness pack: `publiccode.yml` v0.4 (`en`/`sv`) verification, `LicenseRef-Clavis-Sovereign-Dual-1.0` licensing terms, zero third-party dependency lock-in proof, and WCAG 2.1/2.2 AA verification summary. |
| 10 | `gdpr_art15_17_subject` | GDPR Art. 15, 17 & 20 | Data-Subject Rights Readiness & Receipt pack: exportability check across `memory.db` / `lessons.md` / `jobs/`, deterministic erasure workflow checklist, and zero-PII audit verification. |

---

### 4.5 MCP Compliance Resources, URI Templates & Prompts (`7` / `3` / `6`)

Clavis MCP keeps the **`23` native MCP tools** unchanged while expanding first-class read-only (`clavis:read`) MCP resources, URI templates, and prompts in `gateway.py`:

- **`7` Built-In MCP Resources (`resources/list`, `resources/read`):**
  1. `clavis://status/health` (`application/json`) — SQLite WAL health, Merkle audit chain, and server readiness.
  2. `clavis://projects` (`application/json`) — Indexed project catalog with file and symbol counts.
  3. `clavis://memory/lessons` (`text/markdown`) — Shared engineering learnings and ADRs (`lessons.md`).
  4. `clavis://compliance/sbom` (`application/spdx+json`) — Live AST-verified zero-dependency `SPDX-2.3` SBOM.
  5. `clavis://compliance/sbom-cyclonedx` (`application/vnd.cyclonedx+json`) — Live AST-verified `CycloneDX 1.6` SBOM with CISA SSVC metadata.
  6. `clavis://compliance/profiles` (`application/json`) — All `4` EU & Swedish sector compliance profiles, statutory mappings, and default controls.
  7. `clavis://compliance/posture` (`application/json`) — Live deterministic EU & Swedish regulatory posture evaluation.
- **`3` MCP Resource URI Templates (`resources/templates/list`, `resources/read`):**
  1. `clavis://project/{project}/map` (`text/plain`) — Token-budgeted structural project map.
  2. `clavis://compliance/profile/{profile_id}` (`application/json`) — Control specification and policy template for `{profile_id}` (`statlig_myndighet`, `juridik_advokat`, `foretag_enterprise`, `sakerhetsskydd_airgap`).
  3. `clavis://compliance/pack/{pack_type}` (`application/json`) — Live zero-PII evidence pack for `{pack_type}` (any of the 10 pack IDs).
- **`6` Turnkey MCP Prompts (`prompts/list`, `prompts/get`):**
  1. `clavis-onboard-project` (`project?`) — Low-token codebase onboarding workflow.
  2. `clavis-blast-radius` (`symbol`, `project?`) — Reverse-BFS impact analysis before modifying code.
  3. `clavis-compliance-audit` (`since?`) — Merkle ledger, SBOM, and health verification sequence.
  4. `clavis-swedish-public-sector-review` (`profile?`, `since?`) — Guided Swedish OSL `2009:400` / eSam, Förvaltningslagen, and EU AI Act Art. 27 FRIA review.
  5. `clavis-legal-matter-review` (`matter`, `query?`) — Guided Advokatsamfundet `VRGA` Chinese Wall `active_matter` review with Merkle verification.
  6. `clavis-incident-72h-readiness` (`since`, `framework?`) — Tamper-evident 72-hour incident readiness extraction for GDPR Art. 33 and NIS2 Art. 23.

---

### 4.6 `clavis compliance` CLI Reference

All compliance operations are available locally without starting an external network service:

```bash
# 1. List all 4 built-in regulatory profiles and their statutory mappings:
clavis compliance profiles
clavis compliance profiles --json

# 2. Render & validate <CLAVIS_HOME>/compliance_policy.json (fail-closed schema & profile invariants):
clavis compliance verify-policy --profile statlig_myndighet --write-template ~/.clavis/compliance_policy.json --json
clavis compliance verify-policy --policy-file ~/.clavis/compliance_policy.json --json

# 3. Run a live deterministic compliance assessment against <CLAVIS_HOME> and src/clavis_mcp:
clavis compliance assess --profile statlig_myndighet --json

# 4. Generate any of the 10 compliance evidence packs (Markdown or JSON):
clavis compliance pack fria_ai_act_art27 --format markdown --out fria-report.md
clavis compliance pack ropa_gdpr_art30 --format json --out ropa.json

# 5. Generate a CRA / DORA CycloneDX 1.6 zero-dependency SBOM with SSVC metadata:
clavis compliance sbom-cyclonedx src/clavis_mcp --output sbom.cdx.json --json

# 6. Build and verify an Ed25519-sealed RA-FS / Bokforingslagen long-term archive bundle:
clavis compliance archive-bundle --retention-years 7 --sign-key ./owner-keys/ed25519.seed.hex --out ./archive-bundle.json --json
clavis compliance archive-bundle --verify ./archive-bundle.json --pub-key ./owner-keys/ed25519.pub.hex --json
```

| Subcommand | Key Flags | Exit Code Contract |
| --- | --- | --- |
| `clavis compliance profiles` | `--json` | `0` when profile registry loads cleanly. |
| `clavis compliance verify-policy` | `--profile <id>`, `--policy-file <path>`, `--write-template <path>`, `--matter <id>`, `--subject-query <q>`, `--erase-learning-id <id>`, `--enforce-retention`, `--json` | `0` when policy conforms to schema and active profile invariants (and optional GDPR subject controls complete); `1` on unknown keys, invalid types, or missing file. |
| `clavis compliance assess` | `--profile <name>`, `--target <dir>`, `--json` | `0` when all posture checks pass (`ok: true`); `1` when any check fails. |
| `clavis compliance pack <pack_type>` | `--profile <name>`, `--org <name>`, `--system <name>`, `--matter <id>`, `--since <iso>`, `--format json\|markdown`, `--out <path>`, `--json` | `0` when zero-PII evidence pack is generated; `1` on unknown pack or invalid policy. |
| `clavis compliance sbom-cyclonedx [target]` | `--output <path>`, `--package-name <name>`, `--package-version <ver>`, `--json` | `0` when CycloneDX 1.6 SBOM is emitted (`zero_third_party_verified: true`). |
| `clavis compliance archive-bundle` | `--out <path>`, `--since <iso>`, `--retention-years <n>`, `--sign-key <seed_hex_file>`, `--verify <bundle.json>`, `--pub-key <pub_hex_file>`, `--json` | `0` when bundle builds cleanly or verification returns `ok: true`; `1` on invalid signature/digest/proof. |

For day-to-day operational runbooks tailored to public authorities, law firms, enterprises, and air-gapped teams, see [`docs/SECTOR_PLAYBOOKS.md`](SECTOR_PLAYBOOKS.md).
