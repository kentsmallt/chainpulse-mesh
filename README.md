# ChainPulse Mesh

**Multi-Agent Crypto Regime & On-Chain Risk Observatory for the Open Agentic Web (MVP Profile 0.3)**

ChainPulse Mesh is a 100% browser-native, zero-backend, peer-callable multi-agent website built for the [Open Agentic Web Challenge](https://cognizant-agenticweb.devpost.com/). It runs a 4-agent Neuro SAN network directly inside the visitor's browser with Bring-Your-Own-Key (BYOK) inference (Mozilla Otari, OpenRouter, OpenAI, or any OpenAI-compatible router) — so the site host never pays for LLM calls and never sees user credentials.

## What It Does

1. **Client-Side Quantitative Engine (`lib/adaptive-macd.js`)**
   - Computes **7-timeframe Adaptive MACD + Wilder's ADX(14)** (`2h`, `4h`, `8h`, `12h`, `1d`, `3d`, `1w`) directly in the browser from live public Binance CORS klines (`BTCUSDT`, `ETHUSDT`, `SOLUSDT`, `BNBUSDT`).
   - Detects real-time vs. closed-candle zero-axis flips (`JUST_FLIPPED_BULL`, `JUST_FLIPPED_BEAR`, `NEAR_ZERO`) and trend-vs-chop regimes (`STRONG_TREND`, `MODERATE_TREND`, `CHOP_RANGING`).
   - Fetches live **Crypto Fear & Greed** (`api.alternative.me`) and **DeFiLlama** protocol TVL (`api.llama.fi`) directly from public CORS APIs, with automatic deterministic snapshot fallback when offline or in isolated sandboxes.
2. **4-Agent Cooperating Network (`chainpulse_mesh.network.json`)**
   - `chainpulse_desk` *(Front Agent)*: Routes visitor and peer-agent requests and synthesizes grounded briefings.
   - `regime_quant_analyst`: Runs multi-timeframe Adaptive MACD + Wilder ADX scans and cross-asset comparisons.
   - `liquidity_sentiment_analyst`: Cross-checks Fear & Greed crowding and DeFiLlama TVL flows.
   - `risk_devil_advocate`: Adversarial risk auditor that stress-tests any `LONG` or `SHORT` thesis (0–100 risk score + flags for HTF headwinds, HTF/LTF divergence, low-ADX whipsaw chop, unconfirmed flips, and sentiment crowding).
3. **Universally Peer-Callable Action Bridge (`bridge/action-bridge.html`)**
   - Exposes 5 strictly read-only, zero-side-effect telemetry tools (`get_desk_snapshot`, `scan_asset_regime`, `compare_assets_regime`, `get_sentiment_and_liquidity`, `audit_regime_risk`) to any other Open Agentic Web site with visitor consent.
   - Zero private data, zero wallet signing, zero trades, deny-by-default `sly_data` private context.

## Open Agentic Web Artifacts

- `./agent-manifest.json` — Site manifest (networks, BYOK router, peer policy, action declarations)
- `./chainpulse_mesh.network.json` — Data-only Neuro SAN multi-agent network graph
- `./links.json` — Peer link registry
- `./.well-known/nsdeploy.json` & `./.well-known/nsdeploy-agent.json` — Discovery metadata
- `./bridge/action-bridge.html` & `./bridge/bridge-actions.js` — Read-only cross-site action bridge
- `./runtime/` — Reference Open Agentic Web browser runtime

## Quick Start & Verification

```bash
# 1. Run unit tests (Node 22+, zero npm dependencies)
node --test tests/adaptive-macd.test.mjs

# 2. Serve locally with CORS headers
python3 -m http.server 8080

# 3. Run the official Open Agentic Web Stage 1 Conformance Checker
node /path/to/agentic-web/conformance/check_site.mjs http://127.0.0.1:8080/ --local-site
```

## Verification Results (2026-12-23)

- **Unit Tests**: 7/7 passed (`computeEMA`, `computeEfficiencyRatio`, `computeWilderADX`, `computeAdaptiveMacdAdx`, offline deterministic snapshots, adversarial `auditRegimeRisk`, manifest/network schema checks).
- **Official Conformance Suite (`cognizant-ai-labs/agentic-web/conformance/check_site.mjs`)**:
  - Published files: **21/21 PASS** (`S1`, `M1–M5`, `L1`, `N1–N12`, `F1`, `R1`; only `S2` local-HTTP notice which becomes PASS on HTTPS GitHub Pages).
  - Headless Chrome page check: **Turn A & Turn B PASS** — browser runtime booted `chainpulse_desk`, invoked `website_get_desk_snapshot`, and rendered grounded answers in the chat UI.

## Disclaimer

ChainPulse Mesh provides informational market telemetry only and is strictly read-only. Nothing on this site is financial advice.
