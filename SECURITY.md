# Security Policy

Clavis MCP sits between AI agents and your source code, so we treat security reports as the
highest-priority work in the project.

## Supported versions

| Version | Supported |
| --- | --- |
| 1.0.x | Yes |
| Older pre-releases | No |

## Reporting a vulnerability

**Do not open a public issue.** Use GitHub private vulnerability reporting:

<https://github.com/BiscuitMandatory/clavis/security/advisories/new>

Please include the affected version, your platform, the steps to reproduce and the impact you
expect. Remove real secrets and personal data from logs and samples; a fake value of the same
shape is enough.

What you can expect:

| Step | Target |
| --- | --- |
| Acknowledgement | within 3 business days |
| First assessment and severity | within 7 days |
| Fix or mitigation for high and critical issues | within 30 days |
| Public disclosure | coordinated with you, at the latest 90 days after the report |

We credit reporters in the release notes unless you ask us not to. Good-faith research that
follows this policy, avoids privacy violations and service disruption, and gives us reasonable
time to fix the problem will not be pursued legally by the project.

### In scope

- Authentication or authorisation bypass in the gateway (OAuth 2.1, scopes, PIN consent).
- Iron Wall bypass: running a shell, a non-allow-listed program, or touching a forbidden path.
- Firewall bypass for a documented detector (including 3-layer recursive Unbake), or redacted
  values appearing in results, logs or stored state.
- Reading or writing outside the intended project or state directory.
- Weak file permissions on state or token leakage.

### Out of scope

- Findings that need an already compromised user account or a malicious local administrator.
- Secrets in a format that no detector covers (please send these as detector requests).
- Vulnerabilities in optional adapters or other third-party programs; report those upstream.
- Denial of service against a loopback-only installation by its own user.

## Threat model

### Assets

Source code and its index, shared learnings, OAuth tokens and client registrations, peer bearer
tokens, the ability to run commands on the machine, and any secret or personal data that passes
through a tool call.

### Trust boundaries and controls

| Threat | Control | Where |
| --- | --- | --- |
| Unapproved client connects over HTTP | OAuth 2.1 with mandatory PKCE (S256); consent needs a PIN shown only where the gateway runs | `gateway.py`, `edge_oauth.py` |
| Website attacks the local gateway from a browser (DNS rebinding, cross-site requests) | `Host` allowlist, `Origin` check on `/mcp`, no-script consent page with nonce-based CSP and `frame-ancestors 'none'` | `gateway.py`, `edge_proxy.py` |
| Stolen, replayed or cross-client hijacked session/token | Opaque tokens stored only as salted SHA-256 digests; rotating refresh tokens; reuse or code replay revokes the token family; `Mcp-Session-Id` bound to `client_id` | `gateway.py`, `security.py` |
| Brute force of PIN, registration or token endpoint | Sliding-window limits per address and in total; a pending request is cancelled after five wrong PINs | `gateway.py`, `security.py` |
| Over-privileged client | Scopes `clavis:read`, `clavis:write`, `clavis:run`; command execution is never granted by default across all 23 native tools, 7 built-in resources, 3 URI templates and 6 prompts | `gateway.py` |
| Prompt injection asks the agent to run something destructive | Iron Wall: no shells, allowlist, forbidden paths and secret files, destructive-prompt patterns, timeouts, `CREATE_NO_WINDOW` | `runner.py`, `policy.py`, `edge_worker.py` |
| Agent edits the working tree unreviewed | `worktree` mode isolates changes on a branch until a human applies or discards them; `read_only` mode fails on any file change | `runner.py` |
| Encoded secrets or personal data reach a model, a log or the memory store | Firewall with 3-Layer Recursive Unbake, 23 built-in checksum-validated detectors (`LEI`, `SE_VAT_NUMBER` included) + 3 optional sector packs (`statlig`, `juridik`, `foretag`) + write-time hygiene gate | `firewall.py`, `govtech_core.py`, `memory.py` |
| Cross-matter legal context bleed, unverified compliance drift or unsigned archival exports | Declarative `compliance_policy.json`, 4 sector profiles, Chinese Wall `active_matter` (`CLAVIS_ACTIVE_MATTER`), `CLAVIS_AIRGAP` offline lockdown, dual `SPDX-2.3` + `CycloneDX 1.6` (VEX/SSVC) SBOMs, and pure-stdlib RFC 8032 Ed25519 sealing (`ed25519_public_key`, `ed25519_sign`, `ed25519_verify`) | `compliance.py`, `security.py` |
| SSRF during public open-data harvest or peer lookup | HTTPS enforcement, DNS pre-resolution blocking loopback/private/link-local/CGNAT/metadata IPs with pinned socket connection | `govtech_core.py`, `ai_hub.py` |
| Another local user reads Clavis state | Single-user permissions on the state directory and private files (`CLAVIS_STRICT_HOME_ACL=1`) | `security.py` |
| Error handling leaks internals | Generic `server_error` and `Internal error` responses; job views hide internal paths | `gateway.py` |
| Copyleft code contaminates the core | Adapters are separate processes reached over JSON-RPC only | `adapters.py` |

### What Clavis does not protect against

- **It is not a sandbox.** A command that passes the Iron Wall runs with your privileges. Grant
  `clavis:run` only to clients you would trust with a terminal.
- **Software air-gap is not accredited physical isolation.** `CLAVIS_AIRGAP=1` and the `sakerhetsskydd_airgap` profile enforce application-layer offline operation, but they never substitute for accredited physical air-gapping, signals protection (RÖS/TEMPEST), or MUST-approved cryptographic systems legally required under Swedish protective security law (Säkerhetsskyddslagen `2018:585` & `2021:955`) when handling classified information.
- **stdio means full trust.** A client that starts Clavis over stdio gets every scope.
- **The firewall is pattern based.** It lowers the risk of exposure; it does not guarantee that
  no secret or personal detail gets through. Keep real secrets out of repositories.
- **The PIN protects consent, not transport.** Use HTTPS whenever the gateway is reachable
  beyond loopback (`RUNBOOK.md`).
- **Rate limits are per socket address.** Behind a proxy, add limits at the proxy.

## GDPR and the personal-data firewall

Clavis is designed for data minimisation (GDPR Art. 5(1)(c) and Art. 25):

- **Local processing.** The index, the memory store and job records stay on your machine. The
  modules in `src/clavis_mcp/` open outbound connections only for user-initiated CKAN harvests
  (`gov_harvest_ckan`), user-configured external adapters, optional AI API engines, or configured
  Dual-PC peer sync (`peer.json`).
- **3-Layer Recursive Unbake.** `unbake_text` recursively inspects Base64, hexadecimal and URL
  percent-encoded tokens up to depth 3 within a 64 KiB cap; matches are redacted as
  `[REDACTED:ENCODED_<KIND>]` before leaving or entering storage.
- **Scrubbing in both directions.** Text is scrubbed before it is stored, before it is sent to
  a CLI and before it is returned to a client.
- **Reports without values.** A redaction is recorded by kind and position; the removed value is
  never written to a report, a log or the audit file.
- **No identifying telemetry.** The installation id is a random value, not derived from
  hardware or account data.

Built-in detectors (`23` active by default) and optional sector packs:

| Category | Kinds |
| --- | --- |
| Credentials (`12`) | `PRIVATE_KEY`, `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GOOGLE_API_KEY`, `GITHUB_TOKEN`, `XAI_API_KEY`, `AWS_ACCESS_KEY_ID`, `SLACK_TOKEN`, `CLAVIS_TOKEN`, `CLAVIS_LICENSE_KEY`, `JWT`, `BEARER_TOKEN` |
| Financial & corporate identifiers (`6`) | `IBAN` (ISO 13616 `mod-97`), `SE_BANKGIRO` (Luhn), `SE_PLUSGIRO` (Luhn), `PAYMENT_CARD` (Luhn), `LEI` (ISO 17442 20-char Legal Entity Identifier with ISO/IEC 7064 `mod 97-10`, e.g. `549300XXXXXXXXXXXX00`), `SE_VAT_NUMBER` (Swedish VAT number `SE` + Luhn org number + `01`, e.g. `SE55XXXX-XXXX01`) |
| Personal identifiers (`5`) | `SE_PERSONNUMMER` including coordination numbers (Luhn), `SE_ORG_NUMBER` (Luhn), `SE_PHONE` (Swedish mobile and landline numbers with spaces or hyphens, including `+46` / `0046`), `CA_SIN` (Luhn), `EMAIL` |
| Optional sector packs (`3`, via `CLAVIS_FIREWALL_PACKS`) | `statlig` (Swedish agency `diarienummer`, property designations, OSL headers), `juridik` (court `målnummer`, client/matter codes, `K`-dockets, privilege headers), `foretag` (`SIE4` vouchers, OCR references, BAS ledger tags, FHL trade-secret markers) |

Add your own patterns with `CLAVIS_FIREWALL_PATTERNS` or `<CLAVIS_HOME>/firewall_patterns.json`, enable sector packs via `CLAVIS_FIREWALL_PACKS` or `<CLAVIS_HOME>/compliance_policy.json`, and test them with the `scrub_preview` tool.

For EU AI Act, GDPR, NIS2, Cyber Resilience Act (`CycloneDX 1.6` + `SPDX-2.3` + VEX/SSVC), DORA, eIDAS 2.0 (`ed25519_sign` / `ed25519_public_key`), and Swedish statutory compliance (`clavis compliance profiles|assess|pack|sbom-cyclonedx|archive-bundle|verify-policy` across 4 profiles and 10 evidence packs), see [docs/EU_SWEDEN_COMPLIANCE.md](docs/EU_SWEDEN_COMPLIANCE.md), [docs/SECTOR_PLAYBOOKS.md](docs/SECTOR_PLAYBOOKS.md), and [site/public/compliance.html](site/public/compliance.html).

Where personal data can still exist, and how to remove it:

| Location | Content | Erasure |
| --- | --- | --- |
| `memory.db`, `lessons.md` | Scrubbed learnings; author and project labels you supplied | `MemoryStore.delete(id)`; the Markdown mirror is rewritten |
| `jobs/*.json` | Scrubbed command lines and output | Delete the job file |
| `backups/*.zip`, `worktrees/` | Copies of your project files | Delete the archive or discard the worktree |
| `gateway/oauth_state.json` | Client names, redirect URIs, token digests | Revoke, or delete the file to reset all sessions |
| `audit.jsonl` | Tool name, timestamp, redaction counts, RFC 6962 Merkle leaf | Delete or rotate the file |

You remain the data controller for the code and text you index. `RUNBOOK.md` describes export,
erasure and incident handling.

## Operating-system ACLs

All state lives under `CLAVIS_HOME` (default `~/.clavis`).

- **Linux and macOS:** directories are `0700` and files `0600`.
- **Windows:** inherited permissions are removed and full control is granted to the current
  user only (`CLAVIS_STRICT_HOME_ACL=1` by default). The user's SID is detected at runtime with
  `whoami /user` and applied with `icacls` in `*SID` form, so nothing depends on account names
  or the display language. System utilities are resolved from `%SystemRoot%\System32`, never from `PATH`.
- Files are replaced atomically, so a crash cannot leave a half-written token or state file.

If Clavis cannot restrict a path (for example on a file system without ACL support), treat the
state directory as exposed and move `CLAVIS_HOME` to a local disk.

## Hardening checklist

- Keep the default loopback binding unless you need remote access.
- Grant `clavis:run` sparingly and prefer `worktree` or `read_only` mode.
- Review `CLAVIS_ALLOWED_COMMANDS` additions like you would review `sudoers` entries.
- Back up `CLAVIS_HOME` encrypted: it contains OAuth token digests, peer tokens and shared learnings.
- Rotate upstream credentials if the firewall reports that one appeared in output.
