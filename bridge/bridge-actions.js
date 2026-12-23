// Read-only peer-callable actions shared with any Open Agentic Web caller site
// through bridge/action-bridge.html. Exposes strictly public market telemetry
// with zero private user data and zero side effects.
import {
  SUPPORTED_SYMBOLS,
  fetchAssetRegime,
  fetchSentimentAndLiquidity,
  auditRegimeRisk,
} from "../lib/adaptive-macd.js";

class BridgeActions {
  static CALLERS = ["*"];

  static registerActions(actions) {
    actions.register({
      name: "get_desk_snapshot",
      description: "Read a public snapshot of all supported crypto assets (BTCUSDT, ETHUSDT, SOLUSDT, BNBUSDT) and current Fear & Greed / DeFi TVL telemetry.",
      effect: "read",
      allowedCallers: BridgeActions.CALLERS,
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: async () => {
        const [regimes, sentiment] = await Promise.all([
          Promise.all(SUPPORTED_SYMBOLS.map((s) => fetchAssetRegime(s))),
          fetchSentimentAndLiquidity(),
        ]);
        return { ok: true, supportedSymbols: SUPPORTED_SYMBOLS, regimes, sentiment };
      },
    });

    actions.register({
      name: "scan_asset_regime",
      description: "Compute 7-timeframe (2h, 4h, 8h, 12h, 1d, 3d, 1w) Adaptive MACD + Wilder ADX regime for a supported crypto pair.",
      effect: "read",
      allowedCallers: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        properties: {
          symbol: {
            type: "string",
            enum: SUPPORTED_SYMBOLS,
            description: "Trading pair symbol, e.g. BTCUSDT, ETHUSDT, SOLUSDT, BNBUSDT.",
          },
        },
        required: ["symbol"],
        additionalProperties: false,
      },
      execute: async ({ symbol }) => {
        const data = await fetchAssetRegime(symbol);
        return { ok: true, ...data };
      },
    });

    actions.register({
      name: "compare_assets_regime",
      description: "Compare 7-timeframe Adaptive MACD + ADX regime alignment across multiple crypto pairs.",
      effect: "read",
      allowedCallers: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        properties: {
          symbols: {
            type: "array",
            items: { type: "string", enum: SUPPORTED_SYMBOLS },
            minItems: 1,
            maxItems: 4,
          },
        },
        additionalProperties: false,
      },
      execute: async ({ symbols } = {}) => {
        const list = Array.isArray(symbols) && symbols.length > 0 ? symbols : SUPPORTED_SYMBOLS;
        const regimes = await Promise.all(list.map((s) => fetchAssetRegime(s)));
        regimes.sort((a, b) => b.bullCount - a.bullCount || b.averageAdx - a.averageAdx);
        return { ok: true, count: regimes.length, rankedByBullishConfluence: regimes };
      },
    });

    actions.register({
      name: "get_sentiment_and_liquidity",
      description: "Read Crypto Fear & Greed index and DeFiLlama top protocol TVL.",
      effect: "read",
      allowedCallers: BridgeActions.CALLERS,
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: async () => {
        const sentiment = await fetchSentimentAndLiquidity();
        return { ok: true, ...sentiment };
      },
    });

    actions.register({
      name: "audit_regime_risk",
      description: "Run an adversarial risk audit on a LONG or SHORT thesis for a supported asset.",
      effect: "read",
      allowedCallers: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        properties: {
          symbol: { type: "string", enum: SUPPORTED_SYMBOLS },
          thesis: { type: "string", enum: ["LONG", "SHORT"] },
        },
        required: ["symbol", "thesis"],
        additionalProperties: false,
      },
      execute: async ({ symbol, thesis }) => {
        const [regime, sentiment] = await Promise.all([
          fetchAssetRegime(symbol),
          fetchSentimentAndLiquidity(),
        ]);
        const audit = auditRegimeRisk(regime, sentiment, thesis);
        return { ok: true, ...audit, regimeSummary: regime.summaryLabel, source: regime.source };
      },
    });
  }
}

export function registerActions(actions) {
  BridgeActions.registerActions(actions);
}
