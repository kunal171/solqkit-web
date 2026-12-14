export const thinLiquidity = 10_000;
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
const preciseUsd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumSignificantDigits: 6 });

export function formatUsd(value, precise = false) {
  if (value === null || !Number.isFinite(value)) return "Unavailable";
  return (precise ? preciseUsd : usd).format(value);
}
