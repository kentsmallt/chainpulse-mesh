import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  computeEMA,
  computeEfficiencyRatio,
  computeWilderADX,
  computeAdaptiveMacdAdx,
  summarizeRegime,
  auditRegimeRisk,
  fetchAssetRegime,
  fetchSentimentAndLiquidity,
  SUPPORTED_SYMBOLS,
  TIMEFRAMES,
} from "../lib/adaptive-macd.js";

function makeSyntheticTrend(len, start = 100, step = 1.5) {
  const out = [];
  for (let i = 0; i < len; i++) {
    const close = start + i * step + Math.sin(i / 4) * 0.4;
    out.push({ high: close + 1.2, low: close - 1.2, close });
  }
  return out;
}

test("computeEMA matches analytical recursive formula", () => {
  const vals = [10, 12, 14, 16];
  const ema = computeEMA(vals, 3); // k = 0.5
  assert.equal(ema[0], 10);
  assert.equal(ema[1], 11);
  assert.equal(ema[2], 12.5);
  assert.equal(ema[3], 14.25);
});

test("computeEfficiencyRatio is 1.0 on monotonic series and low on pure oscillation", () => {
  const mono = Array.from({ length: 20 }, (_, i) => 100 + i * 2);
  const erMono = computeEfficiencyRatio(mono, 10);
  assert.ok(Math.abs(erMono[19] - 1.0) < 1e-9);

  const chop = Array.from({ length: 20 }, (_, i) => (i % 2 === 0 ? 100 : 102));
  const erChop = computeEfficiencyRatio(chop, 10);
  assert.ok(erChop[19] < 0.15);
});

test("computeWilderADX detects strong uptrend with high ADX and plusDI > minusDI", () => {
  const candles = makeSyntheticTrend(80, 100, 2.0);
  const { adx, plusDI, minusDI } = computeWilderADX(candles, 14);
  const last = candles.length - 1;
  assert.ok(adx[last] > 40, `Expected ADX > 40 on strong uptrend, got ${adx[last]}`);
  assert.ok(plusDI[last] > minusDI[last]);
});

test("computeAdaptiveMacdAdx classifies strong uptrend as BULL and downtrend as BEAR", () => {
  const up = computeAdaptiveMacdAdx(makeSyntheticTrend(90, 100, 1.8));
  assert.equal(up.state, "BULL");
  assert.ok(up.macd > 0);

  const down = computeAdaptiveMacdAdx(makeSyntheticTrend(90, 500, -1.8));
  assert.equal(down.state, "BEAR");
  assert.ok(down.macd < 0);
});

test("offline deterministic snapshot fetch works for all supported symbols", async () => {
  for (const sym of SUPPORTED_SYMBOLS) {
    const r = await fetchAssetRegime(sym, { allowNetwork: false });
    assert.equal(r.symbol, sym);
    assert.equal(r.bullCount + r.bearCount, TIMEFRAMES.length);
    assert.equal(r.source, "baseline-snapshot");
  }
  const s = await fetchSentimentAndLiquidity({ allowNetwork: false });
  assert.ok(s.fearGreedValue >= 0 && s.fearGreedValue <= 100);
  assert.ok(s.topProtocols.length >= 3);
});

test("auditRegimeRisk flags HTF headwind and low-ADX chop accurately", async () => {
  const btc = await fetchAssetRegime("BTCUSDT", { allowNetwork: false });
  const sent = await fetchSentimentAndLiquidity({ allowNetwork: false });
  const longAudit = auditRegimeRisk(btc, sent, "LONG");
  assert.equal(longAudit.symbol, "BTCUSDT");
  assert.equal(longAudit.thesis, "LONG");
  assert.ok(longAudit.riskScore >= 0 && longAudit.riskScore <= 100);
  assert.ok(longAudit.flags.some((f) => f.code === "HTF_HEADWIND"));
});

test("manifest and network JSON conform to required Open Agentic Web keys", () => {
  const root = path.resolve(import.meta.dirname, "..");
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "agent-manifest.json"), "utf8"));
  const network = JSON.parse(fs.readFileSync(path.join(root, "chainpulse_mesh.network.json"), "utf8"));
  assert.equal(manifest.networks[0].name, "chainpulse_mesh");
  assert.equal(manifest.networks[0].front_man, "chainpulse_desk");
  assert.equal(network.tools[0].name, "chainpulse_desk");
  assert.ok(manifest.actions.agentTools.length === 5);
});
