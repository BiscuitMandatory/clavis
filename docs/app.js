// Clavis MCP site behaviour. ES module, no dependencies, no network requests.

// bench:start (generated from benchmarks/latest_results.json by `node site/verify.mjs --sync`; do not edit by hand)
const BENCH = {"benchmark":"clavis-token-savings","clavis_version":"1.0.0","corpus":{"files":25,"raw_bytes":1609135,"raw_tokens":402238,"references":17666,"symbols":1434},"recall_project":{"all_within_budget":true,"budget_tokens":500,"mean_tokens":477.5,"scenarios":[{"cut_vs_full_corpus_pct":99.89,"cut_vs_hit_files_pct":99.63,"hit_files":4,"hit_files_tokens":122350,"hits":9,"query":"token budgeted recall ranking of symbols","recall_tokens":458,"within_budget":true},{"cut_vs_full_corpus_pct":99.88,"cut_vs_hit_files_pct":99.61,"hit_files":3,"hit_files_tokens":124671,"hits":12,"query":"oauth pkce authorization code exchange","recall_tokens":490,"within_budget":true},{"cut_vs_full_corpus_pct":99.88,"cut_vs_hit_files_pct":99.62,"hit_files":4,"hit_files_tokens":123615,"hits":10,"query":"scrub secrets and personal data","recall_tokens":464,"within_budget":true},{"cut_vs_full_corpus_pct":99.88,"cut_vs_hit_files_pct":99.63,"hit_files":4,"hit_files_tokens":134273,"hits":11,"query":"git worktree apply and discard","recall_tokens":492,"within_budget":true},{"cut_vs_full_corpus_pct":99.88,"cut_vs_hit_files_pct":99.64,"hit_files":5,"hit_files_tokens":131825,"hits":9,"query":"firewall pii scrubbing merkle audit","recall_tokens":472,"within_budget":true},{"cut_vs_full_corpus_pct":99.88,"cut_vs_hit_files_pct":99.75,"hit_files":7,"hit_files_tokens":194536,"hits":10,"query":"stale learning detection by file hash","recall_tokens":489,"within_budget":true}],"token_cut_vs_full_corpus_pct":99.88,"token_cut_vs_hit_files_pct":99.65},"session_delta_multi_turn":{"all_within_budget":true,"budget_tokens":800,"engine":"ClavisPropertyGraph.rrf_recall + SessionDeltaCache + L0/L1/L2_knapsack","followup_mean_tokens":126.33,"followup_mean_uncached_tokens":793.83,"followup_token_cut_vs_full_corpus_pct":99.97,"followup_token_cut_vs_turn1_pct":83.95,"graph_edges":3125,"graph_nodes":1458,"in_session_markers_verified":true,"repeat_token_cut_turn2_pct":84.34,"repeat_token_cut_turn3_pct":83.85,"repeat_token_cut_vs_uncached_pct":84.1,"sessions":[{"mcp_session_id":"mcp-session-govtech-unbake","session_tokens_with_delta":1130,"session_tokens_without_delta":2391,"session_total_cut_pct":52.74,"turns":[{"cut_vs_full_corpus_pct":99.8,"cut_vs_turn1_pct":0,"delta_hits":0,"hits":13,"in_session_marker_present":false,"query":"scrub_text_gov_grade unbake_text scrub_obj_gov_grade","repeat_cut_vs_uncached_pct":1.38,"tier_counts":{"IN_SESSION":0,"L0":6,"L1":4,"L2":3},"tokens":786,"turn":1,"uncached_tokens":797,"within_budget":true},{"cut_vs_full_corpus_pct":99.96,"cut_vs_turn1_pct":78.12,"delta_hits":11,"hits":13,"in_session_marker_present":true,"query":"unbake_text scrub_text_gov_grade scrub_obj_gov_grade","repeat_cut_vs_uncached_pct":78.42,"tier_counts":{"IN_SESSION":11,"L0":2,"L1":0,"L2":0},"tokens":172,"turn":2,"uncached_tokens":797,"within_budget":true},{"cut_vs_full_corpus_pct":99.96,"cut_vs_turn1_pct":78.12,"delta_hits":11,"hits":13,"in_session_marker_present":true,"query":"scrub_obj_gov_grade scrub_text_gov_grade unbake_text","repeat_cut_vs_uncached_pct":78.42,"tier_counts":{"IN_SESSION":11,"L0":2,"L1":0,"L2":0},"tokens":172,"turn":3,"uncached_tokens":797,"within_budget":true}]},{"mcp_session_id":"mcp-session-merkle-wal","session_tokens_with_delta":1011,"session_tokens_without_delta":2385,"session_total_cut_pct":57.61,"turns":[{"cut_vs_full_corpus_pct":99.8,"cut_vs_turn1_pct":0,"delta_hits":0,"hits":14,"in_session_marker_present":false,"query":"SelfHealingWalDb verify_integrity_or_heal compute_merkle_root prove_inclusion","repeat_cut_vs_uncached_pct":1.38,"tier_counts":{"IN_SESSION":0,"L0":7,"L1":4,"L2":3},"tokens":789,"turn":1,"uncached_tokens":800,"within_budget":true},{"cut_vs_full_corpus_pct":99.97,"cut_vs_turn1_pct":86.69,"delta_hits":7,"hits":7,"in_session_marker_present":true,"query":"verify_integrity_or_heal SelfHealingWalDb prove_inclusion compute_merkle_root","repeat_cut_vs_uncached_pct":86.73,"tier_counts":{"IN_SESSION":7,"L0":0,"L1":0,"L2":0},"tokens":105,"turn":2,"uncached_tokens":791,"within_budget":true},{"cut_vs_full_corpus_pct":99.97,"cut_vs_turn1_pct":85.17,"delta_hits":8,"hits":8,"in_session_marker_present":true,"query":"prove_inclusion compute_merkle_root SelfHealingWalDb verify_integrity_or_heal","repeat_cut_vs_uncached_pct":85.26,"tier_counts":{"IN_SESSION":8,"L0":0,"L1":0,"L2":0},"tokens":117,"turn":3,"uncached_tokens":794,"within_budget":true}]},{"mcp_session_id":"mcp-session-clavis-rrf","session_tokens_with_delta":978,"session_tokens_without_delta":2376,"session_total_cut_pct":58.84,"turns":[{"cut_vs_full_corpus_pct":99.8,"cut_vs_turn1_pct":0,"delta_hits":0,"hits":7,"in_session_marker_present":false,"query":"ClavisPropertyGraph rrf_recall pack_knapsack_ast SessionDeltaCache","repeat_cut_vs_uncached_pct":0.76,"tier_counts":{"IN_SESSION":0,"L0":2,"L1":4,"L2":1},"tokens":786,"turn":1,"uncached_tokens":792,"within_budget":true},{"cut_vs_full_corpus_pct":99.98,"cut_vs_turn1_pct":87.79,"delta_hits":5,"hits":7,"in_session_marker_present":true,"query":"rrf_recall ClavisPropertyGraph SessionDeltaCache pack_knapsack_ast","repeat_cut_vs_uncached_pct":87.88,"tier_counts":{"IN_SESSION":5,"L0":2,"L1":0,"L2":0},"tokens":96,"turn":2,"uncached_tokens":792,"within_budget":true},{"cut_vs_full_corpus_pct":99.98,"cut_vs_turn1_pct":87.79,"delta_hits":5,"hits":7,"in_session_marker_present":true,"query":"pack_knapsack_ast rrf_recall ClavisPropertyGraph SessionDeltaCache","repeat_cut_vs_uncached_pct":87.88,"tier_counts":{"IN_SESSION":5,"L0":2,"L1":0,"L2":0},"tokens":96,"turn":3,"uncached_tokens":792,"within_budget":true}]}],"three_turn_session_cut_pct":56.39,"total_three_turn_tokens_with_delta":3119,"total_three_turn_tokens_without_delta":7152,"turn1_mean_tokens":787,"turn2_mean_tokens":124.33,"turn3_mean_tokens":128.33,"turns_per_session":3},"symbol_lookup":{"mean_tokens":520,"scenarios":[{"containing_file_tokens":10872,"cut_vs_containing_file_pct":88.57,"cut_vs_full_corpus_pct":99.69,"get_symbol_body_tokens":759,"lookup_tokens":1243,"path":"audit.py","query_symbols_tokens":484,"symbol":"AuditLedger.append"},{"containing_file_tokens":52791,"cut_vs_containing_file_pct":98.78,"cut_vs_full_corpus_pct":99.84,"get_symbol_body_tokens":278,"lookup_tokens":643,"path":"code_index.py","query_symbols_tokens":365,"symbol":"_parse_structural.add"},{"containing_file_tokens":11667,"cut_vs_containing_file_pct":96.63,"cut_vs_full_corpus_pct":99.9,"get_symbol_body_tokens":84,"lookup_tokens":393,"path":"edge_oauth.py","query_symbols_tokens":309,"symbol":"OAuthError"},{"containing_file_tokens":5008,"cut_vs_containing_file_pct":90.06,"cut_vs_full_corpus_pct":99.88,"get_symbol_body_tokens":188,"lookup_tokens":498,"path":"adapters.py","query_symbols_tokens":310,"symbol":"JsonRpcStdioClient.close"},{"containing_file_tokens":43400,"cut_vs_containing_file_pct":98.93,"cut_vs_full_corpus_pct":99.88,"get_symbol_body_tokens":153,"lookup_tokens":463,"path":"govtech_core.py","query_symbols_tokens":310,"symbol":"SelfHealingWalDb.close"},{"containing_file_tokens":19773,"cut_vs_containing_file_pct":97.66,"cut_vs_full_corpus_pct":99.89,"get_symbol_body_tokens":152,"lookup_tokens":462,"path":"relay_client.py","query_symbols_tokens":310,"symbol":"WebSocketConnection.close"},{"containing_file_tokens":52791,"cut_vs_containing_file_pct":99.78,"cut_vs_full_corpus_pct":99.97,"get_symbol_body_tokens":52,"lookup_tokens":114,"path":"code_index.py","query_symbols_tokens":62,"symbol":"ParsedSymbol"},{"containing_file_tokens":8597,"cut_vs_containing_file_pct":96,"cut_vs_full_corpus_pct":99.91,"get_symbol_body_tokens":249,"lookup_tokens":344,"path":"security.py","query_symbols_tokens":95,"symbol":"ensure_private_dir"}],"token_cut_vs_containing_file_pct":95.8,"token_cut_vs_full_corpus_pct":99.87},"target":"clavis_mcp","timing_ms":{"graph_ingest":2515.1,"index":1285,"recall_total":17.2,"session_delta_multi_turn_total":446,"symbol_lookup_total":34.7},"token_estimator":"ceil(characters / 4)"};
// bench:end

const root = document.documentElement;
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const live = $("#live");
function announce(message) {
  if (!live) return;
  live.textContent = "";
  window.setTimeout(() => {
    live.textContent = message;
  }, 40);
}

// ---------- Theme toggle ----------
function initTheme() {
  const toggle = $(".theme-toggle");
  const supported = typeof CSS !== "undefined" && CSS.supports("color", "light-dark(#000, #fff)");
  if (!toggle || !supported) return;
  const KEY = "clavis-theme";
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const system = () => (media.matches ? "dark" : "light");
  const current = () => root.dataset.theme || system();
  const store = (value) => {
    try {
      if (value) window.localStorage.setItem(KEY, value);
      else window.localStorage.removeItem(KEY);
    } catch {
      // Storage blocked: the choice lasts for this page view only.
    }
  };
  const render = () => {
    const mode = current();
    const label = mode === "dark" ? "Switch to light theme" : "Switch to dark theme";
    toggle.dataset.mode = mode;
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
  };
  toggle.addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    if (next === system()) {
      // Back in line with the operating system: drop the override so future OS changes apply again.
      delete root.dataset.theme;
      store(null);
    } else {
      root.dataset.theme = next;
      store(next);
    }
    render();
    announce(next === "dark" ? "Dark theme on" : "Light theme on");
  });
  media.addEventListener("change", render);
  toggle.hidden = false;
  render();
}

// ---------- Mobile menu ----------
function initNav() {
  const button = $(".nav-toggle");
  const nav = $("#site-nav");
  if (!button || !nav) return;
  const setOpen = (open) => {
    nav.dataset.open = String(open);
    button.setAttribute("aria-expanded", String(open));
  };
  button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      button.focus();
    }
  });
  setOpen(false);
}

// ---------- Tabs (WAI-ARIA tabs pattern, automatic activation) ----------
function initTabs() {
  for (const tablist of $$('[role="tablist"]')) {
    const tabs = $$('[role="tab"]', tablist);
    const panelOf = (tab) => document.getElementById(tab.getAttribute("aria-controls"));
    const select = (tab, focus) => {
      for (const item of tabs) {
        const active = item === tab;
        item.setAttribute("aria-selected", String(active));
        item.tabIndex = active ? 0 : -1;
        const panel = panelOf(item);
        if (panel) panel.hidden = !active;
      }
      if (focus) {
        tab.focus();
        tab.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
    };
    tablist.addEventListener("click", (event) => {
      const tab = event.target.closest('[role="tab"]');
      if (tab) select(tab, false);
    });
    tablist.addEventListener("keydown", (event) => {
      const index = tabs.indexOf(document.activeElement);
      if (index < 0) return;
      const moves = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
      if (!(event.key in moves)) return;
      event.preventDefault();
      select(tabs[(moves[event.key] + tabs.length) % tabs.length], true);
    });
    select(tabs.find((tab) => tab.getAttribute("aria-selected") === "true") || tabs[0], false);
  }
}

// ---------- Copy to clipboard ----------
async function writeClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  throw new Error("clipboard unavailable");
}

function initCopy() {
  const timers = new WeakMap();
  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-copy]");
    if (!button) return;
    const source = document.getElementById(button.dataset.copy);
    if (!source) return;
    const label = button.dataset.label || (button.dataset.label = button.textContent.trim());
    let state = "copied";
    try {
      await writeClipboard(source.textContent.trim());
    } catch {
      state = "failed";
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    button.dataset.state = state;
    button.textContent = state === "copied" ? "Copied" : "Press Ctrl+C";
    announce(state === "copied" ? "Copied to clipboard" : "Copy is blocked here. The text is selected: press Ctrl+C or Cmd+C.");
    window.clearTimeout(timers.get(button));
    timers.set(
      button,
      window.setTimeout(() => {
        button.textContent = label;
        delete button.dataset.state;
      }, 2200),
    );
  });
}

// ---------- Benchmark figures, explorer and calculator ----------
const fmtInt = (value) => Math.round(value).toLocaleString("en-US");
const FORMATS = {
  int: fmtInt,
  num: (value) => value.toLocaleString("en-US"),
  pct: (value) => `${value}%`,
  ms: (value) => `${value} ms`,
};
const pick = (path) => path.split(".").reduce((node, key) => (node == null ? undefined : node[key]), BENCH);

function hydrateFigures() {
  for (const node of $$("[data-bench]")) {
    const value = pick(node.dataset.bench);
    if (typeof value === "number") node.textContent = (FORMATS[node.dataset.fmt] || FORMATS.num)(value);
  }
}

function scenarioSets() {
  const corpus = BENCH.corpus.raw_tokens;
  return {
    recall: BENCH.recall_project.scenarios.map((item) => ({
      label: item.query,
      tool: "recall_project",
      clavis: item.recall_tokens,
      files: item.hit_files_tokens,
      filesLabel: item.hit_files === 1 ? "Reading the 1 file that holds the answer" : `Reading the ${item.hit_files} files that hold the answer`,
      filesPct: item.cut_vs_hit_files_pct,
      corpus,
      corpusPct: item.cut_vs_full_corpus_pct,
    })),
    symbol: BENCH.symbol_lookup.scenarios.map((item) => ({
      label: `${item.symbol} in ${item.path}`,
      tool: "query_symbols + get_symbol_body",
      clavis: item.lookup_tokens,
      files: item.containing_file_tokens,
      filesLabel: `Reading all of ${item.path}`,
      filesPct: item.cut_vs_containing_file_pct,
      corpus,
      corpusPct: item.cut_vs_full_corpus_pct,
    })),
  };
}

function initExplorer() {
  const select = $("#ex-scenario");
  if (!select) return;
  const sets = scenarioSets();
  const checked = (name) => $(`input[name="${name}"]:checked`).value;
  const out = {
    rawLabel: $("#ex-raw-label"),
    rawValue: $("#ex-raw-value"),
    rawBar: $("#ex-raw-bar"),
    clavisLabel: $("#ex-clavis-label"),
    clavisValue: $("#ex-clavis-value"),
    clavisBar: $("#ex-clavis-bar"),
    verdict: $("#ex-verdict"),
  };
  const fillScenarios = () => {
    select.replaceChildren(
      ...sets[checked("ex-tool")].map((item, index) => {
        const option = document.createElement("option");
        option.value = String(index);
        option.textContent = item.label;
        return option;
      }),
    );
  };
  const render = () => {
    const item = sets[checked("ex-tool")][Number(select.value) || 0];
    const whole = checked("ex-base") === "corpus";
    const raw = whole ? item.corpus : item.files;
    const pct = whole ? item.corpusPct : item.filesPct;
    out.rawLabel.textContent = whole ? `Sending the whole corpus (${BENCH.corpus.files} files)` : item.filesLabel;
    out.rawValue.textContent = `${fmtInt(raw)} tokens`;
    out.rawBar.style.setProperty("--w", "100%");
    out.clavisLabel.textContent = `Clavis ${item.tool}`;
    out.clavisValue.textContent = `${fmtInt(item.clavis)} tokens`;
    out.clavisBar.style.setProperty("--w", `${((item.clavis / raw) * 100).toFixed(2)}%`);
    out.verdict.replaceChildren(
      Object.assign(document.createElement("strong"), { textContent: `${pct}% fewer tokens` }),
      document.createTextNode(` for this question: ${fmtInt(raw)} down to ${fmtInt(item.clavis)}.`),
    );
  };
  for (const input of $$('input[name="ex-tool"]')) {
    input.addEventListener("change", () => {
      fillScenarios();
      render();
    });
  }
  for (const input of $$('input[name="ex-base"]')) input.addEventListener("change", render);
  select.addEventListener("change", render);
  fillScenarios();
  render();

  const rows = $("#ex-rows");
  const details = $("#ex-details");
  if (rows && details) {
    for (const item of [...sets.recall, ...sets.symbol]) {
      const row = document.createElement("tr");
      const head = Object.assign(document.createElement("th"), { scope: "row", textContent: item.label });
      const cells = [item.tool, `${fmtInt(item.files)} tokens`, `${fmtInt(item.clavis)} tokens`, `${item.filesPct}%`].map((text, index) => {
        const cell = document.createElement("td");
        cell.textContent = text;
        if (index > 0) cell.className = "num";
        return cell;
      });
      row.append(head, ...cells);
      rows.append(row);
    }
    details.hidden = false;
  }
}

function initCalculator() {
  const calls = $("#calc-calls");
  const price = $("#calc-price");
  const output = $("#calc-out");
  const error = $("#calc-error");
  if (!calls || !price || !output || !error) return;
  const scenarios = BENCH.recall_project.scenarios;
  const meanRaw = scenarios.reduce((sum, item) => sum + item.hit_files_tokens, 0) / scenarios.length;
  const meanClavis = BENCH.recall_project.mean_tokens;
  const usd = (value) => value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: value < 100 ? 2 : 0 });
  const render = () => {
    const perDay = Number(calls.value);
    const rate = Number(price.value);
    const callsOk = calls.value !== "" && Number.isFinite(perDay) && perDay >= 1 && perDay <= 1000000;
    const priceOk = price.value !== "" && Number.isFinite(rate) && rate >= 0 && rate <= 1000;
    calls.setAttribute("aria-invalid", String(!callsOk));
    price.setAttribute("aria-invalid", String(!priceOk));
    if (!callsOk || !priceOk) {
      error.textContent = !callsOk ? "Enter questions per day as a number from 1 to 1,000,000." : "Enter a price from 0 to 1,000 US dollars.";
      error.hidden = false;
      output.textContent = "";
      return;
    }
    error.hidden = true;
    const saved = perDay * 30 * (meanRaw - meanClavis);
    output.replaceChildren(
      document.createTextNode(`Reading the files costs ${fmtInt(meanRaw)} tokens per question on average; recall_project costs ${meanClavis}. Over 30 days that is `),
      Object.assign(document.createElement("strong"), { textContent: `${fmtInt(saved)} input tokens avoided` }),
      document.createTextNode(", about "),
      Object.assign(document.createElement("strong"), { textContent: usd((saved / 1e6) * rate) }),
      document.createTextNode(` at $${rate} per million.`),
    );
  };
  calls.addEventListener("input", render);
  price.addEventListener("input", render);
  render();
}

initTheme();
initNav();
initTabs();
initCopy();
if (BENCH) {
  hydrateFigures();
  initExplorer();
  initCalculator();
}
