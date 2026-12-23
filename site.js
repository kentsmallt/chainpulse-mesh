// Mounts the Open Agentic Web browser runtime inside ChainPulse Mesh.
import { ChatFollow } from "./chat-follow.js";

export class AssistantMount {
  static GREETING = "Welcome to ChainPulse Mesh. Ask our 4-agent desk to scan 7-timeframe Adaptive MACD + ADX regimes (BTC, ETH, SOL, BNB), check Fear & Greed + DeFi liquidity, or run an adversarial risk audit on a LONG/SHORT thesis.";

  static async start() {
    const status = document.querySelector("#assistant-status");
    const siteBase = new URL("./", import.meta.url).href;
    try {
      const { boot } = await import("./runtime/index.js");
      const booted = await boot("#agent-app", {
        originUrl: siteBase,
        sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href,
      });
      AssistantMount.engine = booted.engine;
      ChatFollow.start(document.querySelector("#agent-app"));
      const needsKey = AssistantMount.needsKey(booted.engine);
      if (status) {
        status.textContent = needsKey
          ? "Ready — add your BYOK provider key (Otari, OpenRouter, or OpenAI) in AI model settings below to chat with the 4-agent network."
          : "4-agent network connected in your browser.";
      }
      if (!needsKey) {
        AssistantMount.greet();
      }
      return booted.engine;
    } catch (error) {
      if (status) {
        status.textContent = "Assistant runtime unavailable; the interactive quant dashboard above remains fully functional.";
      }
      console.error("Assistant startup failed", error);
      return null;
    }
  }

  static needsKey(engine) {
    return !engine.mockLLM
      && !engine.publisherFundedLLM
      && (!engine.byokKey || engine.byokKey === "demo");
  }

  static greet() {
    const first = document.querySelector("#ns-msgs .ns-msg.bot");
    if (first) {
      first.textContent = AssistantMount.GREETING;
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  AssistantMount.start();
});
