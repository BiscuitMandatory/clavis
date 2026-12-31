# Clavis MCP — Sector Operational Playbooks (`v1.0.0`)

Actionable day-to-day governance blueprints showing **who** operates Clavis MCP, **how** it is run in production workflows, **which threats** are neutralized, and **which exact commands** verify compliance across four regulated European and Swedish operating environments.

For statutory article-by-article mappings, `<CLAVIS_HOME>/compliance_policy.json` schema rules, and all 10 compliance evidence packs, see [`docs/EU_SWEDEN_COMPLIANCE.md`](EU_SWEDEN_COMPLIANCE.md).

---

## Contents

1. [Playbook 1 — Public Sector & Municipalities (`statlig_myndighet`)](#1-playbook-1--public-sector--municipalities-statlig_myndighet)
2. [Playbook 2 — Legal Practice & Judiciary (`juridik_advokat` Chinese Walls)](#2-playbook-2--legal-practice--judiciary-juridik_advokat-chinese-walls)
3. [Playbook 3 — Business, Finance & Accounting (`foretag_enterprise`)](#3-playbook-3--business-finance--accounting-foretag_enterprise)
4. [Playbook 4 — Air-Gapped High-Security Enclaves (`sakerhetsskydd_airgap`)](#4-playbook-4--air-gapped-high-security-enclaves-sakerhetsskydd_airgap)
5. [Cross-Sector Daily Verification Cheat Sheet](#5-cross-sector-daily-verification-cheat-sheet)

---

## 1. Playbook 1 — Public Sector & Municipalities (`statlig_myndighet`)

### Who Uses Clavis

- **State agency, municipal, and regional engineering teams** (*myndigheter, kommuner och regioner*) building case-management platforms, citizen portals, and e-services.
- **Information Security Coordinators (CISO / informationssäkerhetssamordnare)** enforcing OSL (`2009:400`), eSam cloud-sovereignty guidance, and Cybersäkerhetslagen / NIS2 controls.
- **Data Protection Officers (Dataskyddsombud / DPO)** reviewing GDPR Art. 35 DPIAs, Dataskyddslagen (`2018:218` 3 kap. 10 §) `personnummer` safeguards, and EU AI Act Art. 27 Fundamental Rights Impact Assessments (FRIA).
- **Agency Archivists & Procurement Officers** validating Arkivlagen (`1990:782`) / `RA-FS` archival bundles and LOU (`2016:1145`) / DIGG *Offentlig kod* conformance.

### Daily Operating Routine

1. **Workstation & Daemon Provisioning (One-Time):**
   Place `<CLAVIS_HOME>/compliance_policy.json` on the developer workstation or agency server with `"profile_id": "statlig_myndighet"`, `"detector_packs": ["statlig"]`, `"max_visibility": "INTERNAL_G2G"`, and `"allow_cloud_ai_https": false` (or generate via `clavis compliance verify-policy --profile statlig_myndighet --write-template ~/.clavis/compliance_policy.json`).
   ```bash
   export CLAVIS_COMPLIANCE_PROFILE=statlig_myndighet
   export CLAVIS_FIREWALL_PACKS=statlig
   export CLAVIS_STRICT_HOME_ACL=1

   clavis init --windowless
   clavis export-rules --target agents-md --out AGENTS.md
   clavis index .
   clavis daemon start
   ```
2. **Daily Engineering & Case-Rule Analysis:**
   - Developers query 20-language repositories via `recall_project`, `query_symbols`, `get_symbol_body`, and `impact_radius` inside a `~500`-token budget without uploading repositories to third-country cloud indexes.
   - Public open-data integrations harvest DCAT-AP-SE / CKAN catalogues via `gov_harvest_ckan`, which enforces HTTPS, blocks internal IP ranges (SSRF defence), scrubs metadata, and attaches W3C PROV-O SHA-256 provenance (`Öppna data-lagen 2022:818`).
   - Any AI-assisted code change runs through `cli_run` in `worktree` or `read_only` mode so a responsible public official inspects the diff before calling `apply` (`Förvaltningslagen 2017:900` & `EU AI Act Art. 14`).
3. **Release, Public-Record Request & Archival Handover:**
   - Before deploying a release, the team generates FRIA, DPIA, OSL/eSam, and LOU procurement packs and exports an Ed25519-sealed `RA-FS` archive bundle.
   - When handling a public-record request (*utlämnande av allmän handling* under `TF 2 kap.`), operational AI governance logs (`audit.jsonl` / compliance packs) can be verified and reviewed rapidly because zero raw PII or secret values are ever stored in the ledger.

### Threats Neutralized

| Threat | How Clavis Neutralizes It |
| --- | --- |
| Unintended disclosure (*röjande* under OSL `2009:400`) of citizen `personnummer`, `samordningsnummer`, or agency `diarienummer` into AI prompts | Bidirectional 3-Layer Recursive Unbake + `SE_PERSONNUMMER` (Luhn + `day + 60`) + `statlig` detector pack redact both plain and Base64/Hex/URL-encoded identifiers before egress or storage. |
| Third-country cloud lock-in or extraterritorial exposure (eSam / GDPR Ch. V) | Local SQLite WAL residency (`127.0.0.1`), `allow_cloud_ai_https: false` policy enforcement, and zero SaaS vector dependencies. |
| Unaccountable AI edits to statutory administrative logic (`Förvaltningslagen`) | `clavis:run` requires explicit PIN / owner approval; `worktree` isolation prevents unreviewed mutations to active branches. |
| Transitive open-source supply-chain compromise (NIS2 / CRA) | `100%` Python stdlib runtime (`0` third-party dependencies), AST-verified at runtime in `SPDX-2.3` and `CycloneDX 1.6`. |
| Proprietary binary formats failing `RA-FS` e-archive ingestion | `archive-bundle` outputs UTF-8 `JSON`, `JSONL`, `Markdown`, `SHA256SUMS.txt`, RFC 6962 Merkle proofs, and RFC 8032 Ed25519 signatures. |

### Verification Commands

```bash
clavis compliance verify-policy --profile statlig_myndighet --json
clavis compliance assess --profile statlig_myndighet --json
clavis compliance pack fria_ai_act_art27 --format markdown --out fria-art27.md
clavis compliance pack dpia_gdpr_art35 --format markdown --out dpia-art35.md
clavis compliance pack osl_esam_sovereignty --format markdown --out osl-esam.md
clavis compliance pack lou_procurement --format markdown --out lou-digg.md
clavis audit --verify --json
clavis compliance archive-bundle --retention-years 10 --sign-key ./owner-keys/ed25519.seed.hex --out agency-rafs-bundle.json
```

---

## 2. Playbook 2 — Legal Practice & Judiciary (`juridik_advokat` Chinese Walls)

### Who Uses Clavis

- **Law firms (*advokatbyråer*)** governed by *Sveriges advokatsamfunds vägledande regler om god advokatsed* (`VRGA §§ 2.2` confidentiality & `3` conflicts of interest) and statutory testimonial privilege (`Rättegångsbalken RB 36 kap. 5 §`).
- **Judiciary & court technology units (*domstolar / rättsväsendet*)** building and auditing legal-tech systems, contract/statute parsers, and internal case tooling.
- **In-house legal & M&A transaction teams (*bolagsjurister*)** working across strictly compartmentalised deal rooms.

### Daily Operating Routine (Chinese Walls with `active_matter`)

1. **Matter Activation & Conflict Boundary Check (Start of Session):**
   Every legal session binds explicitly to one client/docket identifier (`CLAVIS_ACTIVE_MATTER` / `active_matter` in `compliance_policy.json`, or a dedicated per-matter `CLAVIS_HOME` directory for ultra-strict physical DB separation):
   ```bash
   export CLAVIS_COMPLIANCE_PROFILE=juridik_advokat
   export CLAVIS_ACTIVE_MATTER=MATTER-2026-042
   export CLAVIS_FIREWALL_PACKS=juridik
   export CLAVIS_STRICT_HOME_ACL=1

   clavis compliance verify-policy --profile juridik_advokat --json
   ```
2. **Scoped Recall & Privilege-Safe Drafting / Review:**
   - Invoke the MCP prompt `clavis-legal-matter-review` (`matter="MATTER-2026-042"`) to verify that `active_matter` matches the target workspace.
   - While `juridik_advokat` is active, shared memory reads and writes (`recall_project`, `list_learnings`, `add_shared_learning`), code graph node lookups (`get_node`), `sbom_verify`, `cli_run`/`ai_delegate`/`ai_pipeline` working directories, and `SessionDeltaCache` session keys (`matter:<active_matter>:<session_id>`) are strictly isolated to `active_matter` so lessons or code recorded under `MATTER-2026-042` never surface when switching to `MATTER-2026-108`.
   - The `juridik` firewall pack (`målnummer` across `T`, `B`, `Ö`, `FT`, `Ä`, client-matter codes, privilege headers) runs alongside all `23` built-in detectors (`SE_PERSONNUMMER`, `SE_ORG_NUMBER`, `LEI`, `SE_VAT_NUMBER`, `IBAN`, `EMAIL`, `SE_PHONE`).
   - Pre-screen sensitive snippets before delegating any external prompt with `scrub_preview`.
3. **Matter Switch & Closeout Evidentiary Seal:**
   - Before switching matters, stop or rotate the matter-scoped session, update `CLAVIS_ACTIVE_MATTER`, and re-run `clavis compliance verify-policy --profile juridik_advokat`.
   - At mandate closeout, export a zero-PII Chinese Wall evidence pack and an Ed25519-signed matter archive bundle proving exact isolation boundaries and redaction counts.

### Threats Neutralized

| Threat | How Clavis Neutralizes It |
| --- | --- |
| Cross-client context bleed (*jäv* / Chinese Wall breach under `VRGA § 3`) | Mandatory `active_matter` (`CLAVIS_ACTIVE_MATTER`) partitioning across tools, `SessionDeltaCache`, `cwd`, and MCP resources + optional per-matter `CLAVIS_HOME` directory isolation + fail-closed policy validation. |
| Breach of attorney confidentiality (`VRGA § 2.2` / `RB 36:5`) via court docket numbers, party IDs, or counterparty LEIs | `juridik` pack + 23 built-in checksum-backed detectors (`SE_PERSONNUMMER`, `SE_ORG_NUMBER`, `LEI`, `SE_VAT_NUMBER`, `IBAN`, `EMAIL`) + 3-Layer Unbake redact sensitive identifiers bidirectionally. |
| Audit logs themselves becoming a secondary repository of privileged client secrets | `audit.jsonl` records zero raw text, zero client names, and zero PII — only salted digests, matter boundary receipts, detector kind counts, and RFC 6962 Merkle hashes. |
| Disputed chain of custody during regulatory or bar review | Pure-stdlib RFC 8032 Ed25519 sealing (`--sign-key`) + RFC 6962 logarithmic inclusion proofs (`prove_inclusion` / `verify_inclusion`). |

### Verification Commands

```bash
clavis compliance verify-policy --profile juridik_advokat --json
clavis compliance assess --profile juridik_advokat --json
clavis compliance pack advokat_matter_isolation --matter MATTER-2026-042 --out matter-2026-042-isolation.json
clavis audit --verify --json
clavis compliance archive-bundle --retention-years 10 --sign-key ./owner-keys/ed25519.seed.hex --out matter-2026-042-bundle.json
```

---

## 3. Playbook 3 — Business, Finance & Accounting (`foretag_enterprise`)

### Who Uses Clavis

- **Enterprise software & platform teams** protecting proprietary source code as statutory trade secrets under *Lag (`2018:558`) om företagshemligheter (`FHL`)*.
- **Accounting, payroll, ERP, and fintech developers** building `SIE4`, `BAS`-chart, invoicing, VAT, and payment integrations subject to *Bokföringslagen (`1999:1078` 7 kap.)*.
- **Financial entities & ICT service providers** governed by **DORA (`2022/2554`)**, **NIS2 (`2022/2555`)**, and the **Cyber Resilience Act (`2024/2847`)**.

### Daily Operating Routine

1. **Enterprise Policy & Iron Wall Hardening:**
   Configure `CLAVIS_COMPLIANCE_PROFILE=foretag_enterprise` and `CLAVIS_FIREWALL_PACKS=foretag`, and populate `<CLAVIS_HOME>/iron_wall.json` (starting from [`docs/iron_wall.example.json`](iron_wall.example.json)) with confidential board/ERP directories in `forbidden_paths` and sensitive codenames in `protected_names`:
   ```bash
   export CLAVIS_COMPLIANCE_PROFILE=foretag_enterprise
   export CLAVIS_FIREWALL_PACKS=foretag
   export CLAVIS_STRICT_HOME_ACL=1

   clavis init --all-ais --windowless
   clavis index .
   clavis serve
   ```
2. **Daily ERP, Fintech & Product Engineering:**
   - Built-in `LEI` (`549300XXXXXXXXXXXX00` mask, ISO 17442 `mod 97-10`), `SE_VAT_NUMBER` (`SE55XXXX-XXXX01` mask, Luhn), `SE_ORG_NUMBER`, `IBAN` (`mod-97`), `SE_BANKGIRO`, `SE_PLUSGIRO`, and `PAYMENT_CARD` detectors combine with the `foretag` pack (`SIE4` `#VER` headers, OCR payment numbers, BAS ledger tags, FHL markers) so realistic fixture leaks and production log paste-ins are scrubbed automatically.
   - `add_shared_learning` enforces namespace hygiene: technical code ADRs land in `engineering` (`lessons.md`), whereas non-PII VAT/accounting retention rules without code syntax automatically route into `namespace="business_private"` so internal commercial policies stay out of general code prompts.
   - Multi-turn `Mcp-Session-Id` `[IN_SESSION]` delta caching cuts repeat context tokens by `84.1%`, reducing enterprise LLM API spend while keeping full repository source on-premise (`FHL 2 §` *rimliga åtgärder*).
3. **CI/CD Supply-Chain Attestation & 7-Year Accounting System Archival:**
   - In release pipelines, generate dual `SPDX-2.3` (`clavis sbom`) and `CycloneDX 1.6` + SSVC (`clavis compliance sbom-cyclonedx --output sbom.cdx.json --json`) SBOMs for CRA technical files and DORA ICT third-party registers.
   - At financial year-end, generate `bfl_arkiv_rafs` and an Ed25519-sealed `archive-bundle` retained for `>= 7` years (`Bokföringslagen 7 kap. 2 §`).

### Threats Neutralized

| Threat | How Clavis Neutralizes It |
| --- | --- |
| Loss of statutory trade-secret protection (`FHL 2018:558 2 §`) due to unguarded whole-repo LLM uploads | Token-budgeted local recall (`~500` tokens), single-user OS ACLs (`0700` / `*SID`), OAuth 2.1 PKCE `S256` consent, Iron Wall `forbidden_paths`, and Merkle access logs establish demonstrable *rimliga åtgärder*. |
| Leakage of counterparty `LEI`, `SE_VAT_NUMBER`, `IBAN`, `Bankgiro`/`Plusgiro`, payment cards, or `SIE4` vouchers during debugging | Checksum-validated `23` built-in detectors + `foretag` pack + 3-Layer Unbake scrub values across tool args, CLI stdout/stderr, and learnings. |
| Unverified agent modifications to financial/ledger calculation code | `worktree` execution isolates edits on disposable `clavis/<job_id>` branches until human peer review approves `apply`. |
| Supply-chain backdoors in AI developer tooling (CRA / DORA / NIS2) | Zero third-party Python dependencies (`zero_third_party_verified: true`) verified via AST in both `SPDX-2.3` and `CycloneDX 1.6`. |
| Incomplete 7-year accounting *systemdokumentation* & *behandlingshistorik* (`BFL 7 kap.`) | `bfl_arkiv_rafs` + `archive-bundle --sign-key` preserve immutable SHA-256, Merkle, and Ed25519-signed governance documentation. |

### Verification Commands

```bash
clavis compliance verify-policy --profile foretag_enterprise --json
clavis compliance assess --profile foretag_enterprise --json
clavis sbom src/clavis_mcp
clavis compliance sbom-cyclonedx src/clavis_mcp --output sbom.cdx.json --json
clavis compliance pack ropa_gdpr_art30 --format json --out ropa-art30.json
clavis compliance pack nis2_cra_cyber --format markdown --out nis2-cra-dora.md
clavis compliance pack bfl_arkiv_rafs --out bfl-7yr-pack.json
clavis compliance archive-bundle --retention-years 7 --sign-key ./owner-keys/ed25519.seed.hex --out enterprise-bfl-7yr-bundle.json
```

---

## 4. Playbook 4 — Air-Gapped High-Security Enclaves (`sakerhetsskydd_airgap`)

### Who Uses Clavis

- **Isolated R&D labs, critical-infrastructure engineering teams (energy, grid, rail, water, telecom), and defence-adjacent software enclaves** operating offline development networks.
- **Protective Security Officers (*säkerhetsskyddschefer*)** enforcing strict data-diode / offline workstation rules under *Säkerhetsskyddslagen (`2018:585`)*, *Säkerhetsskyddsförordningen (`2021:955`)*, and NIS2 essential-entity controls.

> **CRITICAL STATUTORY BOUNDARY:**
> `sakerhetsskydd_airgap` (`CLAVIS_AIRGAP=1`) is an **application-level defence-in-depth control**. It **never replaces** the formal *säkerhetsskyddsanalys*, **accredited physical air-gap isolation**, signals protection (*RÖS / TEMPEST*), **Försvarsmakten (MUST)** approved cryptographic equipment, physical facility protection, or personnel security vetting (*säkerhetsprövning*) legally mandated under **Säkerhetsskyddslagen (`2018:585`)** and **Säkerhetsskyddsförordningen (`2021:955`)** when processing *säkerhetsskyddsklassificerade uppgifter*.

### Daily Operating Routine

1. **Offline Artifact Verification & Air-Gap Ingestion:**
   Before transferring Clavis MCP onto an isolated workstation via approved one-way media:
   - Verify `SHA256SUMS.txt` across the clean-room distribution bundle (`scripts/release_dual_track.py --verify-only`).
   - Verify `sbom.spdx.json` and `sbom.cdx.json` confirm `zero_third_party_verified: true` (no wheel/PyPI network fetch is ever needed because Clavis runs entirely on the base Python `>=3.11` standard library).
2. **Enclave Boot with `CLAVIS_AIRGAP=1`:**
   Configure `<CLAVIS_HOME>/compliance_policy.json` with `"profile_id": "sakerhetsskydd_airgap"`, `"air_gap_enforced": true`, `"detector_packs": ["statlig", "juridik", "foretag"]`, and `"allow_cloud_ai_https": false`:
   ```bash
   export CLAVIS_COMPLIANCE_PROFILE=sakerhetsskydd_airgap
   export CLAVIS_AIRGAP=1
   export CLAVIS_HOST=127.0.0.1
   export CLAVIS_STRICT_HOME_ACL=1
   export CLAVIS_FIREWALL_PACKS=statlig,juridik,foretag

   clavis compliance verify-policy --profile sakerhetsskydd_airgap --json
   clavis doctor
   clavis index .
   ```
3. **Offline Operation & Integrity Auditing:**
   - Approved local tools connect over `stdio` (`clavis mcp-stdio`) or `127.0.0.1` loopback only.
   - Any attempt to bind a non-loopback interface, set `CLAVIS_PUBLIC_URL`, launch `clavis relay`, invoke `gov_harvest_ckan`, call an external HTTP adapter, sync peer memory, or dispatch a remote cloud AI API is **blocked fail-closed**.
   - Periodic security audits run `clavis audit --verify --json`, `clavis maintain --auto` (local SQLite WAL integrity check), and `clavis compliance archive-bundle --sign-key ./owner-keys/ed25519.seed.hex --out enclave-audit-bundle.json` using an offline Ed25519 keypair stored under `<CLAVIS_HOME>/owner-keys/`.

### Threats Neutralized

| Threat | How Clavis Neutralizes It |
| --- | --- |
| Accidental network bind or outbound socket egress inside an isolated enclave | `CLAVIS_AIRGAP=1` and `sakerhetsskydd_airgap` fail closed on non-loopback `CLAVIS_HOST`, `CLAVIS_PUBLIC_URL`, `clavis relay`, `gov_harvest_ckan`, HTTP adapters, and remote cloud APIs. |
| Third-party wheel / package implant during offline media transfer | `0` third-party dependencies (`100%` Python stdlib); every `.py` file is AST-audited and SHA-256 hashed in `SPDX-2.3` and `CycloneDX 1.6`. |
| Multi-user workstation read leakage of local index, graph, or audit files | `CLAVIS_STRICT_HOME_ACL=1` enforces `0700`/`0600` on POSIX and runtime `*SID` single-user `icacls` lockdown on Windows. |
| Sensitive enclave markers leaking across local command outputs or logs | All `23` built-in detectors + all `3` sector packs (`statlig`, `juridik`, `foretag`) + 3-Layer Unbake + Iron Wall `iron_wall.json` stay active simultaneously. |
| Undetected tampering with local audit logs | Canonical SHA-256 linear hash chain + RFC 6962 binary Merkle tree + offline RFC 8032 Ed25519 bundle signatures. |

### Verification Commands

```bash
clavis compliance verify-policy --profile sakerhetsskydd_airgap --json
clavis compliance assess --profile sakerhetsskydd_airgap --json
clavis sbom src/clavis_mcp
clavis compliance sbom-cyclonedx src/clavis_mcp --output enclave-sbom.cdx.json --json
clavis audit --verify --json
clavis doctor
clavis compliance archive-bundle --retention-years 10 --sign-key ./owner-keys/ed25519.seed.hex --out enclave-audit-bundle.json
```

---

## 5. Cross-Sector Daily Verification Cheat Sheet

| Operational Goal | Command / MCP Primitive |
| --- | --- |
| Inspect all 4 sector profiles | `clavis compliance profiles` (or MCP resource `clavis://compliance/profile/{profile_id}`) |
| Validate `compliance_policy.json` fail-closed | `clavis compliance verify-policy --policy-file ~/.clavis/compliance_policy.json --json` (or `clavis://compliance/profiles`) |
| Run live EU/Sweden posture check | `clavis compliance assess --json` (or `clavis://compliance/posture`) |
| Test 23 detectors + active sector packs on sample text | MCP tool `scrub_preview` |
| Run Swedish public-sector / FRIA / OSL review | MCP prompt `clavis-swedish-public-sector-review` + `clavis compliance pack fria_ai_act_art27` |
| Run 72h GDPR/NIS2 incident readiness | MCP prompt `clavis-incident-72h-readiness` + `clavis compliance pack nis2_cra_cyber` |
| Verify legal Chinese Wall `active_matter` | MCP prompt `clavis-legal-matter-review` + `clavis compliance pack advokat_matter_isolation` |
| Emit dual CRA / DORA zero-dependency SBOMs | `clavis sbom` (`SPDX-2.3`) + `clavis compliance sbom-cyclonedx --json` (`CycloneDX 1.6`) |
| Verify zero-PII RFC 6962 Merkle ledger | `clavis audit --verify --json` |
| Create Ed25519-sealed RA-FS / BFL 7-year archive | `clavis compliance archive-bundle --sign-key ./owner-keys/ed25519.seed.hex --out archive-bundle.json` |
