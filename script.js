// ChainPulse Mesh — Interactive Browser Dashboard & Shared Page State
// Both the page UI buttons and site-actions.js call methods on App.page so
// human visitors and browser-native agents always observe identical state.
import {
  SUPPORTED_SYMBOLS,
  TIMEFRAMES,
  fetchAssetRegime,
  fetchSentimentAndLiquidity,
  auditRegimeRisk,
} from "./lib/adaptive-macd.js";

export class App {
  static page = null;

  constructor() {
    this.selectedSymbol = "BTCUSDT";
    this.selectedThesis = "LONG";
    this.regimes = {};
    this.sentiment = null;
    this.lastAudit = null;
    this.initialized = false;
  }

  async refreshAll({ allowNetwork = true } = {}) {
    const [regimesList, sentiment] = await Promise.all([
      Promise.all(SUPPORTED_SYMBOLS.map((s) => fetchAssetRegime(s, { allowNetwork }))),
      fetchSentimentAndLiquidity({ allowNetwork }),
    ]);
    for (const r of regimesList) {
      this.regimes[r.symbol] = r;
    }
    this.sentiment = sentiment;
    this.lastAudit = auditRegimeRisk(
      this.regimes[this.selectedSymbol],
      this.sentiment,
      this.selectedThesis
    );
    this.initialized = true;
    this.render();
    return this.getDeskSnapshot();
  }

  async scanAsset(symbol, { allowNetwork = true } = {}) {
    const norm = String(symbol || "BTCUSDT").toUpperCase();
    if (!SUPPORTED_SYMBOLS.includes(norm)) {
      return {
        ok: false,
        field: "symbol",
        reason: `Unsupported symbol "${symbol}". Supported symbols: ${SUPPORTED_SYMBOLS.join(", ")}.`,
      };
    }
    const regime = await fetchAssetRegime(norm, { allowNetwork });
    this.regimes[norm] = regime;
    this.selectedSymbol = norm;
    if (this.sentiment) {
      this.lastAudit = auditRegimeRisk(regime, this.sentiment, this.selectedThesis);
    }
    this.render();
    return { ok: true, ...regime };
  }

  async compareAssets(symbols, { allowNetwork = true } = {}) {
    const list = Array.isArray(symbols) && symbols.length > 0
      ? symbols.map((s) => String(s).toUpperCase())
      : SUPPORTED_SYMBOLS;
    const invalid = list.filter((s) => !SUPPORTED_SYMBOLS.includes(s));
    if (invalid.length > 0) {
      return {
        ok: false,
        field: "symbols",
        reason: `Unsupported symbol(s): ${invalid.join(", ")}. Supported: ${SUPPORTED_SYMBOLS.join(", ")}.`,
      };
    }
    const results = await Promise.all(list.map((s) => fetchAssetRegime(s, { allowNetwork })));
    for (const r of results) this.regimes[r.symbol] = r;
    results.sort((a, b) => b.bullCount - a.bullCount || b.averageAdx - a.averageAdx);
    this.render();
    return { ok: true, count: results.length, rankedByBullishConfluence: results };
  }

  async getSentiment({ allowNetwork = true } = {}) {
    this.sentiment = await fetchSentimentAndLiquidity({ allowNetwork });
    this.render();
    return { ok: true, ...this.sentiment };
  }

  async auditRisk(symbol, thesis = "LONG", { allowNetwork = true } = {}) {
    const norm = String(symbol || this.selectedSymbol).toUpperCase();
    if (!SUPPORTED_SYMBOLS.includes(norm)) {
      return {
        ok: false,
        field: "symbol",
        reason: `Unsupported symbol "${symbol}". Supported: ${SUPPORTED_SYMBOLS.join(", ")}.`,
      };
    }
    const [regime, sentiment] = await Promise.all([
      fetchAssetRegime(norm, { allowNetwork }),
      fetchSentimentAndLiquidity({ allowNetwork }),
    ]);
    this.regimes[norm] = regime;
    this.sentiment = sentiment;
    this.selectedSymbol = norm;
    this.selectedThesis = String(thesis || "LONG").toUpperCase() === "SHORT" ? "SHORT" : "LONG";
    const audit = auditRegimeRisk(regime, sentiment, this.selectedThesis);
    this.lastAudit = audit;
    this.render();
    return { ok: true, ...audit, regimeSummary: regime.summaryLabel, source: regime.source };
  }

  async getDeskSnapshot({ allowNetwork = true } = {}) {
    if (!this.initialized) {
      await this.refreshAll({ allowNetwork });
    }
    return {
      ok: true,
      selectedSymbol: this.selectedSymbol,
      supportedSymbols: SUPPORTED_SYMBOLS,
      timeframes: TIMEFRAMES,
      regimes: SUPPORTED_SYMBOLS.map((s) => this.regimes[s]).filter(Boolean),
      sentiment: this.sentiment,
      latestAudit: this.lastAudit,
      disclaimer: "Informational market telemetry only — not financial advice. Strictly read-only.",
    };
  }

  render() {
    if (typeof document === "undefined") return;
    const grid = document.querySelector("#regime-grid");
    const detail = document.querySelector("#timeframe-detail");
    const sentimentBox = document.querySelector("#sentiment-panel");
    const riskBox = document.querySelector("#risk-panel");
    const badge = document.querySelector("#data-source-badge");

    if (badge && this.regimes[this.selectedSymbol]) {
      const src = this.regimes[this.selectedSymbol].source;
      badge.textContent = src === "live-binance" ? "LIVE PUBLIC APIs" : "VERIFIED SNAPSHOT";
      badge.className = src === "live-binance" ? "pill pill-live" : "pill pill-snap";
    }

    if (grid) {
      grid.innerHTML = "";
      for (const sym of SUPPORTED_SYMBOLS) {
        const r = this.regimes[sym];
        if (!r) continue;
        const card = document.createElement("button");
        card.type = "button";
        card.className = `asset-card ${sym === this.selectedSymbol ? "active" : ""}`;
        card.innerHTML = `
          <div class="asset-head">
            <span class="asset-sym">${sym.replace("USDT", "")}/USDT</span>
            <span class="asset-chg ${r.change24hPct >= 0 ? "pos" : "neg"}">${r.change24hPct >= 0 ? "+" : ""}${r.change24hPct}%</span>
          </div>
          <div class="asset-price">$${Number(r.price).toLocaleString("en-US", { maximumFractionDigits: 2 })}</div>
          <div class="asset-tally">
            <span class="bull-tag">${r.bullCount} Bull</span>
            <span class="bear-tag">${r.bearCount} Bear</span>
            <span class="adx-tag">ADX ${r.averageAdx}</span>
          </div>
          <div class="tf-strip">
            ${TIMEFRAMES.map((tf) => {
              const t = r.timeframes[tf];
              return `<span class="tf-dot ${t?.state === "BULL" ? "bull" : "bear"}" title="${tf}: ${t?.state}">${tf}</span>`;
            }).join("")}
          </div>
        `;
        card.addEventListener("click", () => {
          this.selectedSymbol = sym;
          if (this.sentiment) {
            this.lastAudit = auditRegimeRisk(r, this.sentiment, this.selectedThesis);
          }
          this.render();
        });
        grid.appendChild(card);
      }
    }

    if (detail && this.regimes[this.selectedSymbol]) {
      const r = this.regimes[this.selectedSymbol];
      detail.innerHTML = `
        <div class="panel-header">
          <h3>${r.symbol} · 7-Timeframe Adaptive MACD + Wilder ADX</h3>
          <span class="regime-badge">${r.regime.replaceAll("_", " ")}</span>
        </div>
        <p class="meta-line">Live tally: <strong>${r.summaryLabel}</strong> · Closed candles: <strong>${r.closedSummaryLabel}</strong> · Avg ADX: <strong>${r.averageAdx}</strong> (${r.trendStrength.replaceAll("_", " ")})</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>TF</th><th>MACD</th><th>Signal</th><th>Hist</th><th>ADX(14)</th><th>State</th><th>Alert</th></tr>
            </thead>
            <tbody>
              ${TIMEFRAMES.map((tf) => {
                const t = r.timeframes[tf];
                return `<tr>
                  <td><strong>${tf.toUpperCase()}</strong></td>
                  <td>${t.macd}</td>
                  <td>${t.signal}</td>
                  <td>${t.hist}</td>
                  <td>${t.adx}</td>
                  <td><span class="state-pill ${t.state === "BULL" ? "bull" : "bear"}">${t.state}</span></td>
                  <td>${t.flip === "NONE" ? "—" : `<span class="flip-pill">${t.flip}</span>`}</td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    if (sentimentBox && this.sentiment) {
      const s = this.sentiment;
      sentimentBox.innerHTML = `
        <h3>Macro Sentiment & DeFi Liquidity</h3>
        <div class="kpi-row">
          <div class="kpi">
            <span class="kpi-label">Fear & Greed</span>
            <span class="kpi-val">${s.fearGreedValue} <small>${s.fearGreedLabel}</small></span>
          </div>
          <div class="kpi">
            <span class="kpi-label">Total DeFi TVL</span>
            <span class="kpi-val">$${s.totalDefiTvlUsdB}B</span>
          </div>
        </div>
        <ul class="proto-list">
          ${(s.topProtocols || []).map((p) => `<li><span>${p.name}</span><span>$${p.tvlUsdB}B (${p.change24hPct >= 0 ? "+" : ""}${p.change24hPct}%)</span></li>`).join("")}
        </ul>
      `;
    }

    if (riskBox && this.lastAudit) {
      const a = this.lastAudit;
      riskBox.innerHTML = `
        <div class="panel-header">
          <h3>Adversarial Risk Audit · ${a.symbol}</h3>
          <div class="thesis-toggle">
            <button type="button" id="btn-thesis-long" class="${a.thesis === "LONG" ? "active" : ""}">LONG</button>
            <button type="button" id="btn-thesis-short" class="${a.thesis === "SHORT" ? "active" : ""}">SHORT</button>
          </div>
        </div>
        <div class="risk-meter">
          <span class="risk-score">Risk Score: <strong>${a.riskScore}/100</strong></span>
          <span class="risk-verdict">${a.verdict.replaceAll("_", " ")}</span>
        </div>
        <ul class="flag-list">
          ${a.flags.length === 0
            ? "<li>No major structural risk flags triggered.</li>"
            : a.flags.map((f) => `<li><span class="sev ${f.severity.toLowerCase()}">${f.severity}</span> <strong>${f.code}</strong>: ${f.detail}</li>`).join("")}
        </ul>
        <p class="disclaimer">${a.disclaimer}</p>
      `;
      riskBox.querySelector("#btn-thesis-long")?.addEventListener("click", () => {
        this.selectedThesis = "LONG";
        this.lastAudit = auditRegimeRisk(this.regimes[this.selectedSymbol], this.sentiment, "LONG");
        this.render();
      });
      riskBox.querySelector("#btn-thesis-short")?.addEventListener("click", () => {
        this.selectedThesis = "SHORT";
        this.lastAudit = auditRegimeRisk(this.regimes[this.selectedSymbol], this.sentiment, "SHORT");
        this.render();
      });
    }
  }
}

App.page = new App();

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    App.page.refreshAll({ allowNetwork: true });
    document.querySelector("#btn-refresh-live")?.addEventListener("click", () => {
      App.page.refreshAll({ allowNetwork: true });
    });
  });
}
