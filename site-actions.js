// Registers ChainPulse Mesh's strictly read-only market telemetry actions with
// the Open Agentic Web browser runtime.
import { App } from "./script.js";
import { SUPPORTED_SYMBOLS } from "./lib/adaptive-macd.js";

class SiteActions {
  static registerActions(actions) {
    actions.register({
      name: "get_desk_snapshot",
      description: "Read the current ChainPulse Mesh desk snapshot: all 4 supported crypto pairs (BTCUSDT, ETHUSDT, SOLUSDT, BNBUSDT) with 7-timeframe Adaptive MACD + Wilder ADX regimes, Crypto Fear & Greed sentiment, DeFi TVL, and latest risk audit.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getDeskSnapshot({ allowNetwork: true }),
    });

    actions.register({
      name: "scan_asset_regime",
      description: "Scan a specific crypto pair across all 7 timeframes (2h, 4h, 8h, 12h, 1d, 3d, 1w) using Adaptive MACD + Wilder ADX and return Bull/Bear counts, zero-axis flips, and ADX trend strength.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {
          symbol: {
            type: "string",
            enum: SUPPORTED_SYMBOLS,
            description: "Trading pair symbol (BTCUSDT, ETHUSDT, SOLUSDT, or BNBUSDT).",
          },
        },
        required: ["symbol"],
        additionalProperties: false,
      },
      execute: ({ symbol }) => App.page.scanAsset(symbol, { allowNetwork: true }),
    });

    actions.register({
      name: "compare_assets_regime",
      description: "Compare multiple crypto pairs side-by-side and rank them by 7-timeframe Adaptive MACD bullish confluence and Wilder ADX trend strength.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {
          symbols: {
            type: "array",
            items: { type: "string", enum: SUPPORTED_SYMBOLS },
            minItems: 1,
            maxItems: 4,
            description: "Optional list of symbols to compare; defaults to all 4 supported pairs.",
          },
        },
        additionalProperties: false,
      },
      execute: ({ symbols } = {}) => App.page.compareAssets(symbols, { allowNetwork: true }),
    });

    actions.register({
      name: "get_sentiment_and_liquidity",
      description: "Fetch the latest Crypto Fear & Greed index and DeFiLlama top protocol TVL figures.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getSentiment({ allowNetwork: true }),
    });

    actions.register({
      name: "audit_regime_risk",
      description: "Run an adversarial risk audit on a LONG or SHORT thesis for a supported crypto pair, returning a 0-100 risk score, verdict, and specific structural risk flags (HTF headwind, HTF/LTF divergence, low-ADX chop, unconfirmed flips, sentiment crowding).",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {
          symbol: {
            type: "string",
            enum: SUPPORTED_SYMBOLS,
            description: "Trading pair symbol.",
          },
          thesis: {
            type: "string",
            enum: ["LONG", "SHORT"],
            description: "Directional thesis to stress-test.",
          },
        },
        required: ["symbol", "thesis"],
        additionalProperties: false,
      },
      execute: ({ symbol, thesis }) => App.page.auditRisk(symbol, thesis, { allowNetwork: true }),
    });
  }
}

export function registerActions(actions) {
  SiteActions.registerActions(actions);
}
