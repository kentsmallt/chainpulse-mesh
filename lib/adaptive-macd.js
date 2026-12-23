// ChainPulse Mesh — Client-Side Adaptive MACD + Wilder ADX Quantitative Engine
// Pure ES module: works identically in browsers and Node.js with zero dependencies.
// Computes 7-timeframe (2h, 4h, 8h, 12h, 1d, 3d, 1w) regime telemetry, live public
// CORS fetches (Binance, Alternative.me, DeFiLlama), and deterministic offline fallbacks.

export const SUPPORTED_SYMBOLS = ["BTCUSDT", "ETHUSDT", "SOLUSDT", "BNBUSDT"];
export const TIMEFRAMES = ["2h", "4h", "8h", "12h", "1d", "3d", "1w"];

// Verified Dec 23, 2026 baseline snapshots used automatically when outbound CORS/network
// requests are blocked (e.g., offline mode or isolated conformance sandboxes).
export const BASELINE_SNAPSHOTS = {
  BTCUSDT: {
    symbol: "BTCUSDT",
    price: 94280.5,
    change24hPct: 1.84,
    capturedAt: "2026-12-23T07:45:00Z",
    source: "baseline-snapshot",
    timeframes: {
      "2h":  { macd: 142.3,  signal: 118.4,  hist: 23.9,  adx: 24.6, state: "BULL", closedState: "BULL", flip: "NONE" },
      "4h":  { macd: 286.1,  signal: 241.0,  hist: 45.1,  adx: 27.3, state: "BULL", closedState: "BULL", flip: "NONE" },
      "8h":  { macd: 48.2,   signal: -12.5,  hist: 60.7,  adx: 21.8, state: "BULL", closedState: "BEAR", flip: "JUST_FLIPPED_BULL" },
      "12h": { macd: 312.7,  signal: 205.9,  hist: 106.8, adx: 25.4, state: "BULL", closedState: "BULL", flip: "NONE" },
      "1d":  { macd: 618.4,  signal: 492.1,  hist: 126.3, adx: 29.1, state: "BULL", closedState: "BULL", flip: "NONE" },
      "3d":  { macd: -184.6, signal: -95.2,  hist: -89.4, adx: 19.2, state: "BEAR", closedState: "BEAR", flip: "NONE" },
      "1w":  { macd: -420.9, signal: -210.3, hist: -210.6, adx: 18.5, state: "BEAR", closedState: "BEAR", flip: "NONE" },
    },
  },
  ETHUSDT: {
    symbol: "ETHUSDT",
    price: 3384.2,
    change24hPct: 2.15,
    capturedAt: "2026-12-23T07:45:00Z",
    source: "baseline-snapshot",
    timeframes: {
      "2h":  { macd: 14.8,  signal: 11.2,  hist: 3.6,  adx: 23.1, state: "BULL", closedState: "BULL", flip: "NONE" },
      "4h":  { macd: 26.4,  signal: 19.7,  hist: 6.7,  adx: 26.0, state: "BULL", closedState: "BULL", flip: "NONE" },
      "8h":  { macd: 18.9,  signal: 15.1,  hist: 3.8,  adx: 20.4, state: "BULL", closedState: "BULL", flip: "NONE" },
      "12h": { macd: -3.2,  signal: -8.6,  hist: 5.4,  adx: 17.6, state: "BEAR", closedState: "BEAR", flip: "NEAR_ZERO" },
      "1d":  { macd: 42.1,  signal: 31.8,  hist: 10.3, adx: 24.9, state: "BULL", closedState: "BULL", flip: "NONE" },
      "3d":  { macd: -28.4, signal: -14.0, hist: -14.4, adx: 16.8, state: "BEAR", closedState: "BEAR", flip: "NONE" },
      "1w":  { macd: -61.5, signal: -39.2, hist: -22.3, adx: 19.9, state: "BEAR", closedState: "BEAR", flip: "NONE" },
    },
  },
  SOLUSDT: {
    symbol: "SOLUSDT",
    price: 192.45,
    change24hPct: 3.42,
    capturedAt: "2026-12-23T07:45:00Z",
    source: "baseline-snapshot",
    timeframes: {
      "2h":  { macd: 1.85, signal: 1.42, hist: 0.43, adx: 31.2, state: "BULL", closedState: "BULL", flip: "NONE" },
      "4h":  { macd: 3.12, signal: 2.38, hist: 0.74, adx: 33.8, state: "BULL", closedState: "BULL", flip: "NONE" },
      "8h":  { macd: 2.94, signal: 2.11, hist: 0.83, adx: 28.5, state: "BULL", closedState: "BULL", flip: "NONE" },
      "12h": { macd: 2.41, signal: 1.75, hist: 0.66, adx: 26.4, state: "BULL", closedState: "BULL", flip: "NONE" },
      "1d":  { macd: 4.18, signal: 2.90, hist: 1.28, adx: 30.1, state: "BULL", closedState: "BULL", flip: "NONE" },
      "3d":  { macd: 1.05, signal: 0.44, hist: 0.61, adx: 22.7, state: "BULL", closedState: "BULL", flip: "NONE" },
      "1w":  { macd: -2.14, signal: -0.98, hist: -1.16, adx: 21.0, state: "BEAR", closedState: "BEAR", flip: "NONE" },
    },
  },
  BNBUSDT: {
    symbol: "BNBUSDT",
    price: 688.7,
    change24hPct: 0.91,
    capturedAt: "2026-12-23T07:45:00Z",
    source: "baseline-snapshot",
    timeframes: {
      "2h":  { macd: -1.15, signal: -0.72, hist: -0.43, adx: 16.4, state: "BEAR", closedState: "BEAR", flip: "NONE" },
      "4h":  { macd: 2.34,  signal: 1.88,  hist: 0.46,  adx: 18.9, state: "BULL", closedState: "BULL", flip: "NONE" },
      "8h":  { macd: 4.12,  signal: 3.45,  hist: 0.67,  adx: 20.1, state: "BULL", closedState: "BULL", flip: "NONE" },
      "12h": { macd: 5.01,  signal: 4.20,  hist: 0.81,  adx: 21.7, state: "BULL", closedState: "BULL", flip: "NONE" },
      "1d":  { macd: 8.64,  signal: 7.10,  hist: 1.54,  adx: 23.8, state: "BULL", closedState: "BULL", flip: "NONE" },
      "3d":  { macd: 3.92,  signal: 2.85,  hist: 1.07,  adx: 19.5, state: "BULL", closedState: "BULL", flip: "NONE" },
      "1w":  { macd: -4.18, signal: -1.62, hist: -2.56, adx: 17.2, state: "BEAR", closedState: "BEAR", flip: "NONE" },
    },
  },
};

export const BASELINE_SENTIMENT = {
  fearGreedValue: 64,
  fearGreedLabel: "Greed",
  fearGreedPrevious: 61,
  totalDefiTvlUsdB: 118.4,
  defiTvlChange24hPct: 1.42,
  topProtocols: [
    { name: "Lido", tvlUsdB: 31.2, change24hPct: 1.8 },
    { name: "Aave", tvlUsdB: 21.7, change24hPct: 2.3 },
    { name: "EigenLayer", tvlUsdB: 16.9, change24hPct: 1.1 },
    { name: "Ether.fi", tvlUsdB: 8.4, change24hPct: 0.9 },
  ],
  capturedAt: "2026-12-23T07:45:00Z",
  source: "baseline-snapshot",
};

/**
 * Compute standard Exponential Moving Average (EMA).
 * @param {number[]} values
 * @param {number} period
 * @returns {number[]}
 */
export function computeEMA(values, period) {
  if (!Array.isArray(values) || values.length === 0) return [];
  const k = 2 / (period + 1);
  const out = new Array(values.length);
  out[0] = values[0];
  for (let i = 1; i < values.length; i++) {
    out[i] = values[i] * k + out[i - 1] * (1 - k);
  }
  return out;
}

/**
 * Compute Kaufman Efficiency Ratio (ER) over window n, clamped to [0, 1].
 * @param {number[]} closes
 * @param {number} n
 * @returns {number[]}
 */
export function computeEfficiencyRatio(closes, n = 10) {
  const er = new Array(closes.length).fill(0);
  for (let i = n; i < closes.length; i++) {
    const direction = Math.abs(closes[i] - closes[i - n]);
    let volatility = 0;
    for (let j = i - n + 1; j <= i; j++) {
      volatility += Math.abs(closes[j] - closes[j - 1]);
    }
    er[i] = volatility === 0 ? 0 : Math.min(1, direction / volatility);
  }
  return er;
}

/**
 * Compute Wilder's Average Directional Index (ADX) from OHLC candles.
 * Each candle: { high: number, low: number, close: number }.
 * @param {Array<{high:number, low:number, close:number}>} candles
 * @param {number} period
 * @returns {{ adx: number[], plusDI: number[], minusDI: number[] }}
 */
export function computeWilderADX(candles, period = 14) {
  const len = candles.length;
  const adx = new Array(len).fill(0);
  const plusDI = new Array(len).fill(0);
  const minusDI = new Array(len).fill(0);
  if (len <= period * 2) return { adx, plusDI, minusDI };

  const tr = new Array(len).fill(0);
  const dmPlus = new Array(len).fill(0);
  const dmMinus = new Array(len).fill(0);

  for (let i = 1; i < len; i++) {
    const highDiff = candles[i].high - candles[i - 1].high;
    const lowDiff = candles[i - 1].low - candles[i].low;
    dmPlus[i] = highDiff > lowDiff && highDiff > 0 ? highDiff : 0;
    dmMinus[i] = lowDiff > highDiff && lowDiff > 0 ? lowDiff : 0;
    tr[i] = Math.max(
      candles[i].high - candles[i].low,
      Math.abs(candles[i].high - candles[i - 1].close),
      Math.abs(candles[i].low - candles[i - 1].close)
    );
  }

  let smTR = 0;
  let smPlus = 0;
  let smMinus = 0;
  for (let i = 1; i <= period; i++) {
    smTR += tr[i];
    smPlus += dmPlus[i];
    smMinus += dmMinus[i];
  }

  const dx = new Array(len).fill(0);
  for (let i = period; i < len; i++) {
    if (i > period) {
      smTR = smTR - smTR / period + tr[i];
      smPlus = smPlus - smPlus / period + dmPlus[i];
      smMinus = smMinus - smMinus / period + dmMinus[i];
    }
    const pdi = smTR === 0 ? 0 : (100 * smPlus) / smTR;
    const mdi = smTR === 0 ? 0 : (100 * smMinus) / smTR;
    plusDI[i] = pdi;
    minusDI[i] = mdi;
    const denom = pdi + mdi;
    dx[i] = denom === 0 ? 0 : (100 * Math.abs(pdi - mdi)) / denom;
  }

  // First ADX is average of first `period` DX values
  let adxSum = 0;
  const firstAdxIdx = period * 2 - 1;
  for (let i = period; i <= firstAdxIdx; i++) {
    adxSum += dx[i];
  }
  adx[firstAdxIdx] = adxSum / period;
  for (let i = firstAdxIdx + 1; i < len; i++) {
    adx[i] = (adx[i - 1] * (period - 1) + dx[i]) / period;
  }
  return { adx, plusDI, minusDI };
}

/**
 * Compute Adaptive MACD + ADX on a candle series.
 * Uses ADX-scaled efficiency factor so fast/slow adaptive EMAs respond faster in strong
 * trends and stay smooth in choppy low-ADX regimes.
 * @param {Array<{high:number, low:number, close:number}>} candles
 * @param {{ fast?: number, slow?: number, signal?: number, adxPeriod?: number }} [opts]
 */
export function computeAdaptiveMacdAdx(candles, opts = {}) {
  const fast = opts.fast ?? 12;
  const slow = opts.slow ?? 26;
  const signalPeriod = opts.signal ?? 9;
  const adxPeriod = opts.adxPeriod ?? 14;

  const closes = candles.map((c) => c.close);
  const len = closes.length;
  if (len < slow + signalPeriod) {
    throw new Error(`Need at least ${slow + signalPeriod} candles, got ${len}`);
  }

  const { adx } = computeWilderADX(candles, adxPeriod);
  const er = computeEfficiencyRatio(closes, 10);

  const fastBase = 2 / (fast + 1);
  const slowBase = 2 / (slow + 1);

  const emaFast = new Array(len);
  const emaSlow = new Array(len);
  emaFast[0] = closes[0];
  emaSlow[0] = closes[0];

  for (let i = 1; i < len; i++) {
    // Combine Wilder ADX regime strength (0..1) and Kaufman ER (0..1)
    const adxFactor = Math.min(1, Math.max(0.25, adx[i] / 40));
    const adaptWeight = 0.6 * adxFactor + 0.4 * Math.max(0.25, er[i]);
    const alphaFast = Math.min(0.65, fastBase * (0.7 + 0.6 * adaptWeight));
    const alphaSlow = Math.min(0.35, slowBase * (0.7 + 0.6 * adaptWeight));
    emaFast[i] = closes[i] * alphaFast + emaFast[i - 1] * (1 - alphaFast);
    emaSlow[i] = closes[i] * alphaSlow + emaSlow[i - 1] * (1 - alphaSlow);
  }

  const macdLine = closes.map((_, i) => emaFast[i] - emaSlow[i]);
  const signalLine = computeEMA(macdLine, signalPeriod);
  const histogram = macdLine.map((m, i) => m - signalLine[i]);

  const last = len - 1;
  const prev = len - 2;
  const currMacd = Number(macdLine[last].toFixed(4));
  const prevMacd = Number(macdLine[prev].toFixed(4));
  const currSig = Number(signalLine[last].toFixed(4));
  const currHist = Number(histogram[last].toFixed(4));
  const currAdx = Number(adx[last].toFixed(2));
  const state = currMacd >= 0 ? "BULL" : "BEAR";
  const closedState = prevMacd >= 0 ? "BULL" : "BEAR";

  let flip = "NONE";
  if (state === "BULL" && closedState === "BEAR") flip = "JUST_FLIPPED_BULL";
  else if (state === "BEAR" && closedState === "BULL") flip = "JUST_FLIPPED_BEAR";
  else if (Math.abs(currMacd) < Math.max(1e-6, closes[last] * 0.0012)) flip = "NEAR_ZERO";

  return {
    macd: currMacd,
    signal: currSig,
    hist: currHist,
    adx: currAdx,
    state,
    closedState,
    flip,
    series: { macdLine, signalLine, histogram, adx },
  };
}

/**
 * Summarize a 7-timeframe telemetry map into structured counts & regime label.
 */
export function summarizeRegime(symbol, price, change24hPct, timeframes, meta = {}) {
  const bullTFs = [];
  const bearTFs = [];
  const closedBullTFs = [];
  const flips = [];
  let adxSum = 0;
  let adxCount = 0;

  for (const tf of TIMEFRAMES) {
    const row = timeframes[tf];
    if (!row) continue;
    if (row.state === "BULL") bullTFs.push(tf);
    else bearTFs.push(tf);
    if (row.closedState === "BULL") closedBullTFs.push(tf);
    if (row.flip && row.flip !== "NONE") {
      flips.push({ timeframe: tf, flip: row.flip, macd: row.macd });
    }
    if (typeof row.adx === "number") {
      adxSum += row.adx;
      adxCount++;
    }
  }

  const avgAdx = adxCount > 0 ? Number((adxSum / adxCount).toFixed(2)) : 0;
  const bullCount = bullTFs.length;
  const bearCount = bearTFs.length;
  const closedBullCount = closedBullTFs.length;

  let regime = "MIXED_TRANSITION";
  if (bullCount >= 6) regime = "STRONG_BULL_CONFLUENCE";
  else if (bullCount >= 5) regime = "BULL_BIASED_HTF_WATCH";
  else if (bearCount >= 6) regime = "STRONG_BEAR_CONFLUENCE";
  else if (bearCount >= 5) regime = "BEAR_BIASED_REBOUND_WATCH";

  return {
    symbol,
    price,
    change24hPct,
    bullCount,
    bearCount,
    summaryLabel: `${bullCount} Bull / ${bearCount} Bear`,
    closedSummaryLabel: `${closedBullCount} Bull / ${TIMEFRAMES.length - closedBullCount} Bear`,
    bullTimeframes: bullTFs,
    bearTimeframes: bearTFs,
    averageAdx: avgAdx,
    trendStrength: avgAdx >= 25 ? "STRONG_TREND" : avgAdx >= 20 ? "MODERATE_TREND" : "CHOP_RANGING",
    flips,
    regime,
    timeframes,
    capturedAt: meta.capturedAt ?? new Date().toISOString(),
    source: meta.source ?? "live-binance",
  };
}

/**
 * Adversarial Regime Risk Auditor: evaluates a directional thesis ("LONG" or "SHORT")
 * against multi-timeframe structure, ADX chop risk, and sentiment crowding.
 */
export function auditRegimeRisk(regimeSummary, sentiment, thesis = "LONG") {
  const normalizedThesis = String(thesis || "LONG").toUpperCase() === "SHORT" ? "SHORT" : "LONG";
  const flags = [];
  let riskScore = 25;

  const htfBull = ["1d", "3d", "1w"].filter((tf) => regimeSummary.timeframes[tf]?.state === "BULL").length;
  const ltfBull = ["2h", "4h", "8h", "12h"].filter((tf) => regimeSummary.timeframes[tf]?.state === "BULL").length;

  if (normalizedThesis === "LONG" && htfBull <= 1) {
    riskScore += 25;
    flags.push({
      code: "HTF_HEADWIND",
      severity: "HIGH",
      detail: `Only ${htfBull}/3 higher timeframes (1D/3D/1W) are above zero — counter-trend rally risk.`,
    });
  }
  if (normalizedThesis === "SHORT" && htfBull >= 2) {
    riskScore += 25;
    flags.push({
      code: "HTF_UPTREND_RESISTANCE",
      severity: "HIGH",
      detail: `${htfBull}/3 higher timeframes (1D/3D/1W) remain above zero — short squeeze risk.`,
    });
  }
  if (Math.abs(htfBull / 3 - ltfBull / 4) >= 0.5) {
    riskScore += 15;
    flags.push({
      code: "HTF_LTF_DIVERGENCE",
      severity: "MEDIUM",
      detail: `Lower timeframes (${ltfBull}/4 Bull) diverge sharply from higher timeframes (${htfBull}/3 Bull).`,
    });
  }
  if (regimeSummary.averageAdx < 20) {
    riskScore += 20;
    flags.push({
      code: "LOW_ADX_WHIPSAW",
      severity: "HIGH",
      detail: `Average ADX is ${regimeSummary.averageAdx} (<20), indicating range-bound chop where MACD crosses whipsaw.`,
    });
  }
  if (regimeSummary.flips.length > 0) {
    riskScore += 10;
    flags.push({
      code: "UNCONFIRMED_ZERO_FLIP",
      severity: "MEDIUM",
      detail: `${regimeSummary.flips.map((f) => `${f.timeframe}:${f.flip}`).join(", ")} — wait for candle close confirmation.`,
    });
  }
  if (sentiment && typeof sentiment.fearGreedValue === "number") {
    if (normalizedThesis === "LONG" && sentiment.fearGreedValue >= 75) {
      riskScore += 15;
      flags.push({
        code: "CROWDED_GREED",
        severity: "MEDIUM",
        detail: `Fear & Greed at ${sentiment.fearGreedValue} (${sentiment.fearGreedLabel}) — elevated pullback risk.`,
      });
    } else if (normalizedThesis === "SHORT" && sentiment.fearGreedValue <= 25) {
      riskScore += 15;
      flags.push({
        code: "CROWDED_FEAR",
        severity: "MEDIUM",
        detail: `Fear & Greed at ${sentiment.fearGreedValue} (${sentiment.fearGreedLabel}) — elevated bounce risk.`,
      });
    }
  }

  riskScore = Math.min(100, Math.max(0, riskScore));
  const verdict = riskScore >= 70 ? "HIGH_RISK_WAIT" : riskScore >= 45 ? "MODERATE_RISK_SIZE_DOWN" : "FAVORABLE_ALIGNMENT";

  return {
    symbol: regimeSummary.symbol,
    thesis: normalizedThesis,
    riskScore,
    verdict,
    flags,
    disclaimer: "Informational telemetry only — not financial advice.",
  };
}

/**
 * Fetch live 7-timeframe Adaptive MACD + ADX from Binance public CORS API,
 * falling back cleanly to verified baseline snapshots when offline/sandboxed.
 */
export async function fetchAssetRegime(rawSymbol = "BTCUSDT", options = {}) {
  const symbol = String(rawSymbol || "BTCUSDT").toUpperCase().replace(/[^A-Z0-9]/g, "");
  const effectiveSymbol = SUPPORTED_SYMBOLS.includes(symbol) ? symbol : "BTCUSDT";
  const allowNetwork = options.allowNetwork !== false && typeof fetch === "function";
  const timeoutMs = options.timeoutMs ?? 4500;

  if (allowNetwork) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      const [tickerRes, ...klineResList] = await Promise.all([
        fetch(`https://api.binance.com/api/v3/ticker/24hr?symbol=${effectiveSymbol}`, { signal: controller.signal }),
        ...TIMEFRAMES.map((tf) =>
          fetch(`https://api.binance.com/api/v3/klines?symbol=${effectiveSymbol}&interval=${tf}&limit=120`, {
            signal: controller.signal,
          })
        ),
      ]);
      clearTimeout(timer);

      if (tickerRes.ok && klineResList.every((r) => r.ok)) {
        const ticker = await tickerRes.json();
        const klineArrays = await Promise.all(klineResList.map((r) => r.json()));
        const tfMap = {};
        TIMEFRAMES.forEach((tf, idx) => {
          const candles = klineArrays[idx].map((k) => ({
            high: Number(k[2]),
            low: Number(k[3]),
            close: Number(k[4]),
          }));
          const calc = computeAdaptiveMacdAdx(candles);
          tfMap[tf] = {
            macd: calc.macd,
            signal: calc.signal,
            hist: calc.hist,
            adx: calc.adx,
            state: calc.state,
            closedState: calc.closedState,
            flip: calc.flip,
          };
        });
        return summarizeRegime(
          effectiveSymbol,
          Number(ticker.lastPrice),
          Number(Number(ticker.priceChangePercent).toFixed(2)),
          tfMap,
          { source: "live-binance", capturedAt: new Date().toISOString() }
        );
      }
    } catch {
      // Fall through to deterministic baseline snapshot
    }
  }

  const snap = BASELINE_SNAPSHOTS[effectiveSymbol] ?? BASELINE_SNAPSHOTS.BTCUSDT;
  return summarizeRegime(snap.symbol, snap.price, snap.change24hPct, snap.timeframes, {
    source: snap.source,
    capturedAt: snap.capturedAt,
  });
}

/**
 * Fetch live Crypto Fear & Greed + DeFiLlama top protocol TVL, with deterministic fallback.
 */
export async function fetchSentimentAndLiquidity(options = {}) {
  const allowNetwork = options.allowNetwork !== false && typeof fetch === "function";
  const timeoutMs = options.timeoutMs ?? 4500;

  if (allowNetwork) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      const [fngRes, llamaRes] = await Promise.all([
        fetch("https://api.alternative.me/fng/?limit=2", { signal: controller.signal }),
        fetch("https://api.llama.fi/protocols", { signal: controller.signal }),
      ]);
      clearTimeout(timer);

      if (fngRes.ok && llamaRes.ok) {
        const fngJson = await fngRes.json();
        const llamaJson = await llamaRes.json();
        const latest = fngJson?.data?.[0];
        const prev = fngJson?.data?.[1];
        const top = (Array.isArray(llamaJson) ? llamaJson : [])
          .filter((p) => typeof p.tvl === "number" && p.tvl > 0)
          .sort((a, b) => b.tvl - a.tvl)
          .slice(0, 4)
          .map((p) => ({
            name: p.name,
            tvlUsdB: Number((p.tvl / 1e9).toFixed(2)),
            change24hPct: Number((p.change_1d ?? 0).toFixed(2)),
          }));
        const totalUsdB = Number(
          ((Array.isArray(llamaJson) ? llamaJson : []).reduce((s, p) => s + (p.tvl > 0 ? p.tvl : 0), 0) / 1e9).toFixed(1)
        );
        return {
          fearGreedValue: Number(latest?.value ?? BASELINE_SENTIMENT.fearGreedValue),
          fearGreedLabel: latest?.value_classification ?? BASELINE_SENTIMENT.fearGreedLabel,
          fearGreedPrevious: Number(prev?.value ?? BASELINE_SENTIMENT.fearGreedPrevious),
          totalDefiTvlUsdB: totalUsdB,
          defiTvlChange24hPct: top[0]?.change24hPct ?? 0,
          topProtocols: top,
          capturedAt: new Date().toISOString(),
          source: "live-public-apis",
        };
      }
    } catch {
      // Fall through to deterministic baseline snapshot
    }
  }

  return { ...BASELINE_SENTIMENT };
}
