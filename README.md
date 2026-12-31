<!-- mcp-name: io.github.BiscuitMandatory/clavis-mcp -->

<p align="center">
  <img src="assets/logo.svg" alt="Clavis MCP logo" width="128" height="128">
</p>

<h1 align="center">Clavis MCP</h1>

<p align="center">
  <strong>Sovereign, local-first MCP context gateway — public documentation &amp; compliance portal.</strong><br>
  23 native MCP tools, 7 built-in resources, 3 URI templates, 6 prompts, 23-detector GDPR/Swedish firewall,<br>
  RFC 6962 Merkle audit ledger, zero third-party runtime dependencies, and Ed25519 licensing.<br>
  <a href="https://biscuitmandatory.github.io/clavis/">Website &amp; Compliance Trust Center</a>
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: LicenseRef-Clavis-Sovereign-Dual-1.0" src="https://img.shields.io/badge/license-Sovereign%20Dual%201.0-0b4f8a.svg"></a>
  <a href="SPEC.md"><img alt="Version: 1.0.0" src="https://img.shields.io/badge/version-1.0.0-0b4f8a.svg"></a>
  <a href="SPEC.md"><img alt="MCP 2025-06-18" src="https://img.shields.io/badge/MCP-2025--06--18-0b4f8a.svg"></a>
  <a href="SPEC.md"><img alt="Runtime dependencies: 0" src="https://img.shields.io/badge/dependencies-0-2ea44f.svg"></a>
</p>

## Source Code Protection &amp; Licensing

Clavis MCP is exclusively owned and copyrighted by **BiscuitMandatory** (`Copyright 2026 BiscuitMandatory. All Rights Reserved.`) and licensed under the **Clavis MCP Sovereign &amp; Commercial Dual License v1.0** (`LicenseRef-Clavis-Sovereign-Dual-1.0`). See [LICENSE](LICENSE) and [NOTICE](NOTICE).

- This public repository hosts **documentation, benchmark results, legal notices, security policy, and the GitHub Pages trust center only**.
- Runtime source code, tests, scripts, and build tooling are **proprietary and hosted privately**. Zero Python source files are published here.
- Commercial production, WAN/edge/relay exposure, multi-node federation, and EU/Swedish regulated sector compliance packs (`enterprise-gov`) require a valid RFC 8032 Ed25519 `CLV1.*` license certificate issued directly by **BiscuitMandatory** (verified offline against the creator public key in [LICENSE](LICENSE)).

## License Tiers

| Tier | Scope |
| --- | --- |
| `community-eval` | Personal, non-commercial single-workstation loopback (`127.0.0.1` / `stdio`) evaluation (`$0`, no license file). |
| `commercial-pro` | Commercial production, non-loopback/WAN gateway, edge proxy/worker, relay tunnels, and multi-node federation (signed `CLV1.*` license). |
| `enterprise-gov` | All `commercial-pro` rights plus EU &amp; Swedish regulated sector profiles, all 10 compliance assurance packs, `gov_harvest_ckan`, and RA-FS / Bokforingslagen archive sealing. |
| `sovereign-owner` | Exclusive creator/owner perpetual license (`BiscuitMandatory`). |

## Documentation &amp; Trust Center

| Resource | Description |
| --- | --- |
| [Live Website](https://biscuitmandatory.github.io/clavis/) | Interactive token-savings explorer, setup guide, and trust center |
| [Compliance Trust Center](https://biscuitmandatory.github.io/clavis/compliance.html) | EU &amp; Sweden regulatory matrix, 4 sector profiles, and 10 evidence packs ([site/public/compliance.html](site/public/compliance.html)) |
| [docs/EU_SWEDEN_COMPLIANCE.md](docs/EU_SWEDEN_COMPLIANCE.md) | EU (AI Act, GDPR, NIS2, CRA, DORA, eIDAS 2.0) and Swedish law mapping |
| [docs/SECTOR_PLAYBOOKS.md](docs/SECTOR_PLAYBOOKS.md) | Operational blueprints for public sector, legal practices, enterprise, and air-gapped teams |
| [docs/ARCHITECTURE_CATALOG.md](docs/ARCHITECTURE_CATALOG.md) | Architecture catalog and `<CLAVIS_HOME>` layout |
| [docs/CONNECTORS.md](docs/CONNECTORS.md) | 22 local AI clients and OAuth 2.1 cloud web connectors |
| [SPEC.md](SPEC.md) | Technical specification and MCP contract |
| [SECURITY.md](SECURITY.md) | Threat model and private vulnerability reporting |
| [CHANGELOG.md](CHANGELOG.md) | Release notes |
| [benchmarks/latest_results.json](benchmarks/latest_results.json) | Measured token-savings benchmark output |

## Voluntary Support &amp; Inquiries

For licensing inquiries or private security reports, see [SECURITY.md](SECURITY.md). Voluntary support: <https://paypal.me/BiscuitMandatory>.
