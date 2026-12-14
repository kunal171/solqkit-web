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

export function MarketCredit({ asOf }: { asOf?: string }) {
  return (
    <div className="market-credit">
      <a href="https://www.coingecko.com/api">Data by Coingecko API</a>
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
