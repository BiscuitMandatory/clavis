# Clavis MCP — Client & Cloud Connectors Guide (`v1.0.0`)

Clavis MCP connects to **22 local desktop, IDE, and CLI AI clients** over `stdio` or loopback HTTP via `clavis init`, and to **cloud web AI connectors** (`ChatGPT`, `Claude.ai`, `Grok.com`, `Muse`, `Open WebUI`, `LibreChat`) over OAuth 2.1 PKCE S256 Streamable HTTP (`/mcp`) or HTTP+SSE (`/mcp/sse`).

Every client shares one `<CLAVIS_HOME>` state directory (`index.db`, `clavis_graph.db`, `memory.db`, `audit.jsonl`), benefits from bidirectional 3-Layer Unbake secret/PII scrubbing, and exposes Clavis MCP's **23 tools**, **MCP resources**, and **MCP prompts**. Local loopback/stdio evaluation (`community-eval`) runs without a key; non-loopback/WAN gateway, edge, relay, and multi-node connectors require a signed `commercial-pro`, `enterprise-gov`, or `sovereign-owner` Ed25519 `CLV1.*` license (`clavis license install <file>`).

---

## 1. Quick Turnkey Setup (`clavis init`)

```bash
# Preview every detected AI client configuration change without touching disk:
clavis init --dry-run

# Configure all detected AI clients on this machine (windowless pythonw.exe on Windows):
clavis init --windowless

# Configure specific clients by key or alias:
clavis init --clients claude-code,cursor,vscode,opencode,roo-code,jetbrains --windowless

# Configure all 22 supported client slots explicitly (or inspect in JSON):
clavis init --clients all --dry-run --json

# Point local clients at a running Streamable HTTP gateway instead of spawning stdio:
clavis init --clients cursor,vscode,opencode --http-url http://127.0.0.1:7625/mcp

# Also index the current repository during initialization:
clavis init --windowless --workspace .
```

### Safety Guarantees of `clavis init`

- **Non-destructive merge:** Parses existing UTF-8 (with or without BOM), JSON with comments (JSONC), and TOML without erasing unrelated MCP servers or editor settings.
- **Atomic writes + backups:** Writes via temporary sibling replacement and preserves the previous configuration as `<filename>.clavis-backup-<timestamp>`.
- **Zero console popups on Windows:** `--windowless` registers `pythonw.exe -u -m clavis_mcp mcp-stdio` so background IDE tool calls never flash terminal windows.

---

## 2. All 22 Supported Local Clients

Paths below use `<HOME>` (`~` on Linux/macOS, `%USERPROFILE%` on Windows) and `<APP_CONFIG>` (`%APPDATA%` on Windows, `~/Library/Application Support` on macOS, `${XDG_CONFIG_HOME:-~/.config}` on Linux).

| # | Client Key | Client Name | Aliases | Format & Section | Default Configuration Path |
| --- | --- | --- | --- | --- | --- |
| 1 | `claude-code` | Claude Code | `claude`, `claude_code`, `claude-cli` | JSON · `mcpServers` (`type: "stdio"` / `"http"`) | `${CLAUDE_CONFIG_DIR:-<HOME>}/.claude.json` |
| 2 | `claude-desktop` | Claude Desktop | `claude_desktop`, `desktop` | JSON · `mcpServers` (`stdio`) | `<APP_CONFIG>/Claude/claude_desktop_config.json` |
| 3 | `codex` | OpenAI Codex CLI | `openai-codex` | TOML · `[mcp_servers.clavis]` | `${CODEX_HOME:-<HOME>/.codex}/config.toml` |
| 4 | `grok` | Grok CLI | `grok-cli` | TOML · `[mcp_servers.clavis]` | `${GROK_HOME:-<HOME>/.grok}/config.toml` |
| 5 | `grokbot` | GrokBot | `grok-bot` | JSON · `mcpServers` | `${GROKBOT_HOME:-<HOME>/.grokbot}/mcp_config.json` |
| 6 | `grokbuild` | GrokBuild | `grok-build` | JSON · `mcpServers` | `${GROKBUILD_HOME:-<HOME>/.grokbuild}/mcp_config.json` |
| 7 | `cursor` | Cursor | `cursor-agent` | JSON · `mcpServers` | `<HOME>/.cursor/mcp.json` |
| 8 | `vscode` | Visual Studio Code | `code`, `vs-code` | JSON · `servers` (`type: "stdio"` / `"http"`) | `<APP_CONFIG>/Code/User/mcp.json` |
| 9 | `windsurf` | Windsurf | `codeium` | JSON · `mcpServers` | `<HOME>/.codeium/windsurf/mcp_config.json` |
| 10 | `copilot` | GitHub Copilot CLI | `gh-copilot`, `copilot-cli` | JSON · `mcpServers` (`type: "local"`, `tools: ["*"]`) | `${COPILOT_HOME:-<HOME>/.copilot}/mcp-config.json` |
| 11 | `antigravity` | Google Antigravity | `agy` | JSON · `mcpServers` (`command` or `serverUrl`) | `<HOME>/.gemini/config/mcp_config.json` |
| 12 | `zed` | Zed | — | JSON · `context_servers` | `<APP_CONFIG>/Zed/settings.json` (Windows) or `${XDG_CONFIG_HOME:-<HOME>/.config}/zed/settings.json` |
| 13 | `cline` | Cline (VS Code) | `claude-dev` | JSON · `mcpServers` | `<APP_CONFIG>/Code/User/globalStorage/saoudrizwan.claude-dev/settings/cline_mcp_settings.json` |
| 14 | `roo-code` | Roo Code (VS Code) | `roo`, `roo-cline` | JSON · `mcpServers` | `<APP_CONFIG>/Code/User/globalStorage/rooveterinaryinc.roo-cline/settings/mcp_settings.json` |
| 15 | `kilo-code` | Kilo Code (VS Code) | `kilo`, `kilocode` | JSON · `mcpServers` | `<APP_CONFIG>/Code/User/globalStorage/kilocode.kilo-code/settings/mcp_settings.json` |
| 16 | `continue` | Continue | `cn` | JSON · `mcpServers` | `${CONTINUE_GLOBAL_DIR:-<HOME>/.continue}/mcpServers/clavis.json` |
| 17 | `opencode` | OpenCode | — | JSON · `mcp` (`type: "local"` list `command` or `type: "remote"` `url`) | `${XDG_CONFIG_HOME:-<HOME>/.config}/opencode/opencode.json` |
| 18 | `trae` | Trae | — | JSON · `mcpServers` | `<APP_CONFIG>/Trae/User/mcp.json` |
| 19 | `kiro` | Kiro IDE & CLI | `kiro-cli` | JSON · `mcpServers` | `<HOME>/.kiro/settings/mcp.json` |
| 20 | `amazon-q` | Amazon Q Developer | `q`, `amazonq` | JSON · `mcpServers` | `<HOME>/.aws/amazonq/mcp.json` |
| 21 | `jetbrains` | JetBrains Junie / AI | `junie`, `intellij` | JSON · `mcpServers` | `<HOME>/.junie/mcp/mcp.json` |
| 22 | `augment` | Augment Code | `auggie` | JSON · `mcpServers` | `<HOME>/.augment/settings.json` |

Verify configured clients at any time with:

```bash
clavis status
clavis doctor
```

---

## 3. Cloud Web Connectors & OAuth 2.1 (`clavis connect`)

Cloud web assistants require an HTTPS origin fronting your local `clavis serve` gateway (`127.0.0.1:7625`) with `CLAVIS_PUBLIC_URL=https://clavis.example.org`.

Use `clavis connect` to generate exact endpoints, OAuth 2.1 discovery URLs, and copy-pasteable setup instructions for any target:

```bash
# Print connection recipes for all targets using your HTTPS origin:
clavis connect --public-url https://clavis.example.org

# Target a single cloud connector or infrastructure recipe (human or --json):
clavis connect --target chatgpt --public-url https://clavis.example.org
clavis connect --target claude-web --public-url https://clavis.example.org
clavis connect --target grok-web --public-url https://clavis.example.org
clavis connect --target muse --public-url https://clavis.example.org
clavis connect --target open-webui --public-url https://clavis.example.org
clavis connect --target librechat --public-url https://clavis.example.org
clavis connect --json --public-url https://clavis.example.org
```

### Cloud & Self-Hosted Web Connector Matrix

| Target (`--target`) | Transport Endpoint | Auth & OAuth 2.1 Flow | Approval Step |
| --- | --- | --- | --- |
| `chatgpt` (ChatGPT Custom MCP Connector) | `https://clavis.example.org/mcp` | OAuth 2.1 DCR (`/.well-known/oauth-authorization-server`) + PKCE `S256` | Enter 8-digit terminal PIN on `/authorize` or run `clavis oauth approve` |
| `claude-web` (Claude.ai Integrations) | `https://clavis.example.org/mcp` | OAuth 2.1 Protected Resource (`/.well-known/oauth-protected-resource`) + PKCE `S256` | Enter 8-digit terminal PIN or run `clavis oauth approve` |
| `grok-web` (Grok.com / xAI Web MCP) | `https://clavis.example.org/mcp` | OAuth 2.1 PKCE `S256` (`clavis:read clavis:write` default) | Enter 8-digit terminal PIN or run `clavis oauth approve` |
| `muse` (Muse / Mobile & Web MCP Clients) | `https://clavis.example.org/mcp` (or `/mcp/sse`) | OAuth 2.1 PKCE `S256` with rotating refresh tokens | Enter 8-digit terminal PIN or run `clavis oauth approve` |
| `open-webui` (Open WebUI MCP Tool Server) | `http://127.0.0.1:7625/mcp` (local) or `https://clavis.example.org/mcp` | OAuth 2.1 Bearer token (Streamable HTTP) | Approve once via PIN or `clavis oauth approve` |
| `librechat` (`librechat.yaml` `mcpServers`) | `http://127.0.0.1:7625/mcp` (`type: streamable-http`) or `stdio` | OAuth 2.1 or local `stdio` (`clavis mcp-stdio`) | Automatic on `stdio`; PIN / `clavis oauth approve` on HTTP |

### Headless Owner Approval (`clavis oauth`)

When running `clavis daemon start` or a remote tunnel where you prefer approving pending OAuth 2.1 browser sign-ins from an SSH or local terminal instead of typing the PIN in the browser:

```bash
clavis oauth list-pending
clavis oauth approve <request_id>
# Optional: explicitly upgrade a trusted client to include clavis:run
clavis oauth approve <request_id> --scopes "clavis:read clavis:write clavis:run"
```

---

## 4. Exporting Token-Minimal Agent Rules (`clavis export-rules`)

AI agents save the most tokens when their workspace rules instruct them to call `recall_project`, `query_symbols`, `get_symbol_body`, and `impact_radius` instead of dumping whole source files into context.

`clavis export-rules` generates ready-to-commit instruction snippets tailored for major agent rule formats:

```bash
# Print to stdout (default: AGENTS.md format)
clavis export-rules

# Write directly to standard workspace rule files:
clavis export-rules --target agents-md --out AGENTS.md
clavis export-rules --target claude-md --out CLAUDE.md
clavis export-rules --target cursor-mdc --out .cursor/rules/clavis.mdc
clavis export-rules --target copilot-instructions --out .github/copilot-instructions.md
clavis export-rules --target windsurfrules --out .windsurfrules

# Structured JSON output for tooling pipelines:
clavis export-rules --target cursor-mdc --json
```

---

## 5. First-Class MCP `resources` & `prompts`

Clients that support MCP resource attachment (`@clavis:...`) or slash prompts (`/clavis-...`) automatically discover Clavis MCP's capabilities during `initialize`:

### Built-In MCP Resources (`resources/list`, `resources/templates/list`, `resources/read`)

| URI / URI Template | MIME Type | Scope | Returned Content (Firewall-Scrubbed) |
| --- | --- | --- | --- |
| `clavis://status/health` | `application/json` | `clavis:read` | SQLite WAL health, RFC 6962 Merkle audit status, and readiness probe |
| `clavis://projects` | `application/json` | `clavis:read` | All indexed projects with file and symbol counts |
| `clavis://memory/lessons` | `text/markdown` | `clavis:read` | Shared engineering learnings and ADRs (`lessons.md`) |
| `clavis://compliance/sbom` | `application/spdx+json` | `clavis:read` | Live AST-verified zero-dependency `SPDX-2.3` Software Bill of Materials |
| `clavis://project/{project}/map` | `text/plain` | `clavis:read` | Token-budgeted structural file and top-level symbol map for `{project}` |

### Built-In MCP Prompts (`prompts/list`, `prompts/get`)

| Prompt Name | Arguments | Purpose |
| --- | --- | --- |
| `clavis-onboard-project` | `project` (optional) | Guides an agent through rapid, low-token architectural onboarding using `list_projects`, `project_map`, and `recall_project`. |
| `clavis-blast-radius` | `symbol` (required), `project` (optional) | Instructs an agent to trace callers, callees, and reverse-BFS impact hops via `get_symbol_body`, `find_references`, and `impact_radius` before editing code. |
| `clavis-compliance-audit` | `since` (optional) | Runs a sovereign security and compliance verification sequence across `server_health`, `sbom_verify`, and `compliance_report`. |

---

## 6. Tunnels, Containers & Inspector Recipes

All infrastructure targets below can also be printed dynamically via `clavis connect --target <name> --public-url https://clavis.example.org`.

### 6.1 Docker (`--target docker`)

```bash
docker build -t clavis-mcp:1.0.0 .
docker run -d --name clavis-mcp \
  -p 127.0.0.1:7625:7625 \
  -v clavis-state:/var/lib/clavis \
  -e CLAVIS_PIN=12345678 \
  clavis-mcp:1.0.0

curl -fsS http://127.0.0.1:7625/readyz
```

### 6.2 Cloudflare Tunnel (`--target cloudflare-tunnel`)

Start Clavis with your HTTPS origin so OAuth 2.1 issuer metadata matches the public hostname:

```bash
CLAVIS_HOST=127.0.0.1 CLAVIS_PORT=7625 CLAVIS_PUBLIC_URL=https://clavis.example.org clavis serve
```

Forward the public `Host` header unchanged (do not set `httpHostHeader` overrides) and keep response buffering off for SSE keep-alives:

```yaml
tunnel: <TUNNEL_ID>
credentials-file: /etc/cloudflared/<TUNNEL_ID>.json
ingress:
  - hostname: clavis.example.org
    service: http://127.0.0.1:7625
  - service: http_status:404
```

### 6.3 Tailscale Funnel (`--target tailscale-funnel`)

Expose loopback `:7625` over automatic Tailscale TLS (`https://<machine>.<tailnet>.ts.net`):

```bash
CLAVIS_HOST=127.0.0.1 CLAVIS_PORT=7625 CLAVIS_PUBLIC_URL=https://my-host.tailnet.ts.net clavis serve
tailscale funnel --bg 7625
```

### 6.4 MCP Inspector & Direct `curl` (`--target mcp-inspector` / `rest-curl`)

```bash
# Unauthenticated liveness, readiness, and OAuth 2.1 metadata checks:
curl -fsS http://127.0.0.1:7625/healthz
curl -fsS http://127.0.0.1:7625/readyz
curl -fsS http://127.0.0.1:7625/.well-known/oauth-authorization-server

# Interactive protocol inspection over stdio (full local trust):
npx @modelcontextprotocol/inspector python -m clavis_mcp mcp-stdio
```

---

## 7. Optional Out-of-Process Custom Adapters

Clavis MCP keeps `ADAPTERS = {}` empty by default so zero third-party or copyleft dependencies ever enter the core process. To bridge an external MCP server behind Clavis MCP's firewall scrubber over an out-of-process JSON-RPC boundary:

```bash
export CLAVIS_ENABLE_EXTERNAL_ADAPTERS=1
# Either spawn a local stdio MCP server command (JSON argv array):
export CLAVIS_ADAPTER_DOCS_CMD='["custom-docs-mcp", "--stdio"]'
# Or forward to a remote HTTPS MCP endpoint:
export CLAVIS_ADAPTER_SEARCH_URL="https://mcp.example.org/mcp"
export CLAVIS_ADAPTER_SEARCH_TOKEN="<opaque-token-set-in-env-only>"
```

Inspect adapter health via `federated_status` (or legacy `adapter_status`) and invoke external tools via `adapter_call` — all responses pass through Clavis MCP's 3-Layer Unbake firewall before reaching the caller.
