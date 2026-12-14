"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ChartRange, PoolHistory, TrendingMarket, TrendingToken } from "../../lib/market-api.mjs";
import { formatUsd } from "../../lib/market-format.mjs";
import { drawPriceChart } from "../../lib/price-chart.mjs";
import { CoinGeckoCredit, MarketCredit, Metrics, readMarket } from "../market-ui";

const ranges: ChartRange[] = ["24h", "7d", "30d"];
const percentage = new Intl.NumberFormat("en-US", { signDisplay: "exceptZero", maximumFractionDigits: 2 });
const refreshMs = 60_000;

function percent(value: number | null) {
  return value === null ? "Unavailable" : percentage.format(value) + "%";
}

function PoolChart({ token, updatedAt }: { token: TrendingToken; updatedAt: string }) {
  const [range, setRange] = useState<ChartRange>("24h");
  const [history, setHistory] = useState<{ range: ChartRange; points: PoolHistory["points"] } | null>(null);
  const [error, setError] = useState("");
  const canvas = useRef<HTMLCanvasElement>(null);
  const { mint, pool } = token;

  useEffect(() => {
    const controller = new AbortController();
    const query = new URLSearchParams({ mint, range });
    setError("");
    void readMarket<PoolHistory>("pools/" + pool + "/chart?" + query, controller.signal).then(
      (result) => {
        if (controller.signal.aborted) return;
        if (result.mint !== mint || result.pool !== pool) {
          setError("The chart response is for a different pool.");
          return;
        }
        setHistory({ range, points: result.points });
      },
      (failure: unknown) => {
        if (!controller.signal.aborted) {
          setError(failure instanceof Error ? failure.message : "Price history is unavailable.");
        }
      },
    );
    return () => controller.abort();
  }, [mint, pool, range, updatedAt]);

  const visible = history?.range === range ? history.points : undefined;
  useEffect(() => {
    const node = canvas.current;
    if (!node || !visible?.length) return;
    const draw = () => drawPriceChart(node, visible, {
      line: "#16765e", grid: "#d5dfda", labels: "#51645c", fill: "#58ac9145", transparent: "#58ac9100",
    });
    draw();
    const resize = new ResizeObserver(draw);
    resize.observe(node);
    return () => resize.disconnect();
  }, [visible]);

  return (
    <>
      <div className="chart-controls" role="group" aria-label="Chart range">
        {ranges.map((option) => (
          <button key={option} type="button" aria-pressed={range === option} onClick={() => setRange(option)}>{option}</button>
        ))}
      </div>
      {visible?.length ? (
        <canvas
          ref={canvas} className="chart" role="img"
          aria-label={range + " USD price history. Latest close " + formatUsd(visible.at(-1)?.close ?? null, true)}
        />
      ) : (
        <p className="chart-placeholder" role="status">{error || (visible ? "No price history for this range." : "Loading price history…")}</p>
      )}
      {error && Boolean(visible?.length) && <p className="status error" role="status">Showing the previous chart. {error}</p>}
    </>
  );
}

export function HotTokens() {
  const [data, setData] = useState<TrendingMarket | null>(null);
  const [activeMint, setActiveMint] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const request = useRef<AbortController | null>(null);

  const refresh = useCallback(async () => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setLoading(true);
    setError("");
    try {
      const next = await readMarket<TrendingMarket>("hot", controller.signal);
      if (!controller.signal.aborted) setData(next);
    } catch (failure) {
      if (!controller.signal.aborted) setError(failure instanceof Error ? failure.message : "Market data is unavailable.");
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const interval = window.setInterval(() => {
      if (!document.hidden) void refresh();
    }, refreshMs);
    return () => {
      window.clearInterval(interval);
      request.current?.abort();
    };
  }, [refresh]);

  const tokens = data?.tokens ?? [];
  const selected = tokens.find(({ mint }) => mint === activeMint) ?? tokens[0];
  return (
    <section>
      <div className="intro intro-row">
        <div>
          <h1>Hot tokens</h1>
          <p>Trending Solana pools over the past 24 hours. <CoinGeckoCredit /></p>
        </div>
        <button type="button" className="secondary" disabled={loading} onClick={() => void refresh()}>Refresh prices</button>
      </div>
      {error && <p className="status error" role="alert">{tokens.length ? "Showing the last prices. " : ""}{error}</p>}
      <div className="markets">
        <section className="surface token-list" aria-label="Trending tokens">
          <h2>Trending now</h2>
          {!tokens.length && !error && <p role="status" className="status">{loading ? "Loading trending tokens…" : "No trending pools returned."}</p>}
          {tokens.map((token) => (
            <button
              type="button" className="token-row" key={token.mint}
              aria-pressed={token.mint === selected?.mint}
              onClick={() => setActiveMint(token.mint)}
            >
              <span className="token-name">
                <strong>{token.symbol ?? token.name ?? token.mint.slice(0, 8)}</strong>
                {token.symbol && token.name && <small>{token.name}</small>}
              </span>
              <span className="token-values">
                <strong>{formatUsd(token.priceUsd, true)}</strong>
                <small className={token.change24h === null ? "" : token.change24h < 0 ? "down" : "up"}>
                  {percent(token.change24h)}
                </small>
              </span>
            </button>
          ))}
        </section>
        {selected && data && (
          <section className="surface detail" aria-label="Selected market">
            <div className="detail-header">
              <div>
                <h2>{selected.name ?? selected.symbol ?? "Unnamed token"}</h2>
                <p className="address">{selected.mint}</p>
              </div>
              <Link className="secondary" href={{ pathname: "/review", query: { mint: selected.mint } }}>Review mint</Link>
            </div>
            <Metrics rows={[
              ["Latest pool price", formatUsd(selected.priceUsd, true)],
              ["Pool liquidity", formatUsd(selected.liquidityUsd)],
              ["Pool 24h change", percent(selected.change24h)],
            ]} />
            <PoolChart key={selected.pool + ":" + selected.mint} token={selected} updatedAt={data.asOf} />
            <MarketCredit asOf={data.asOf} />
          </section>
        )}
      </div>
    </section>
  );
}
