"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import type { TokenMarket } from "../lib/market-api.mjs";
import { formatUsd, thinLiquidity } from "../lib/market-format.mjs";
import { MarketCredit, Metrics, readMarket } from "./market-ui";

type ReviewState = { type: "idle" | "loading" } | { type: "loaded"; token: TokenMarket } | { type: "error"; message: string };

export function TokenReview({ initialMint }: { initialMint: string }) {
  const [mint, setMint] = useState(initialMint);
  const [review, setReview] = useState<ReviewState>({ type: "idle" });
  const request = useRef<AbortController | null>(null);
  const lookup = useCallback(async (address: string) => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setReview({ type: "loading" });
    try {
      const token = await readMarket<TokenMarket>("tokens/" + encodeURIComponent(address), controller.signal);
      if (token.mint !== address) throw new Error("Market data is for another mint.");
      if (!controller.signal.aborted) setReview({ type: "loaded", token });
    } catch (error) {
      if (!controller.signal.aborted) setReview({
        type: "error", message: error instanceof Error ? error.message : "Market data is unavailable.",
      });
    }
  }, []);

  useEffect(() => {
    void lookup(initialMint);
    return () => request.current?.abort();
  }, [initialMint, lookup]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void lookup(mint.trim());
  }

  const token = review.type === "loaded" ? review.token : null;
  return (
    <section className="review-page">
      <div className="intro">
        <h1>Review a Solana token</h1>
        <p>Check the exact mint, price and liquidity of a mainnet token.</p>
      </div>
      <form className="surface lookup" onSubmit={submit}>
        <label htmlFor="mint">Solana mint address</label>
        <div className="input-row">
          <input
            id="mint" name="mint" value={mint} required maxLength={44}
            autoComplete="off" autoCapitalize="none" spellCheck={false}
            onChange={(event) => {
              request.current?.abort();
              setMint(event.target.value);
              setReview({ type: "idle" });
            }}
          />
          <button className="primary" type="submit" disabled={review.type === "loading"}>Review token</button>
        </div>
        {review.type === "loading" && <p role="status" className="status">Loading token data…</p>}
        {review.type === "error" && <p role="alert" className="status error">{review.message}</p>}
      </form>
      {token && (
        <section className="surface result" aria-label="Market review">
          <h2>{token.name ?? "Token name unavailable"}{token.symbol && " · " + token.symbol}</h2>
          <p className="address">{token.mint}</p>
          <Metrics rows={[
            ["Token price", formatUsd(token.priceUsd, true)],
            ["Reported liquidity", formatUsd(token.liquidityUsd)],
            ["24h volume", formatUsd(token.volumeUsd)],
          ]} />
          {token.liquidityUsd !== null && token.liquidityUsd < thinLiquidity && (
            <p className="notice">Thin liquidity. Reported reserves are below $10,000.</p>
          )}
          {(token.priceUsd === null || token.liquidityUsd === null) && (
            <p className="notice">CoinGecko has incomplete market data for this mint.</p>
          )}
          <MarketCredit asOf={token.asOf} />
        </section>
      )}
      <p className="wallet-link">
        Want to try passkey and Falcon approvals? <a href="https://github.com/kunal171/solqkit#test-the-passkey-withdrawal">Run the LocalNet wallet demo</a>.
      </p>
    </section>
  );
}
