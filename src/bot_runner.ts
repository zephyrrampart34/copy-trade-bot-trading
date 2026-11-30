// Copy Trade Bot (v2.3.2) — Execution Engine Configuration (build 405d5b4a)
export interface StrategyConfig {
  readonly name: string;
  readonly version: string;
  readonly buildId: string;
  readonly maxSlippageBps: number;
  readonly priorityFeeMicroLamports: number;
  readonly simulationMode: boolean;
}

export const defaultConfig: StrategyConfig = {
  name: "Copy Trade Bot",
  version: "v2.3.2",
  buildId: "405d5b4a",
  maxSlippageBps: 89,
  priorityFeeMicroLamports: 25000,
  simulationMode: false,
};
