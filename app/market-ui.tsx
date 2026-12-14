import type { ReactNode } from "react";

export function Metrics({ rows }: { rows: readonly (readonly [string, ReactNode])[] }) {
  return (
    <dl className="metrics">
      {rows.map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  );
}

export function CoinGeckoCredit() {
  return <a className="coingecko-credit" href="https://www.coingecko.com/api">Powered by CoinGecko API</a>;
}

export function MarketCredit({ asOf }: { asOf?: string }) {
  return (
    <div className="market-credit">
      <CoinGeckoCredit />
      {asOf && <time dateTime={asOf}>Updated {new Date(asOf).toLocaleTimeString(undefined, {
        hour: "numeric",
        minute: "2-digit",
      })}</time>}
    </div>
  );
}

export async function readMarket<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`/api/market/${path}`, { signal });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? "Market data is unavailable.");
  return data;
}
