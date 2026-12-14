import type { PricePoint } from "./market-api.mjs";

export function drawPriceChart(
  canvas: HTMLCanvasElement,
  points: readonly PricePoint[],
  colors?: Partial<Record<"grid" | "labels" | "fill" | "transparent" | "line", string>>,
): void;
