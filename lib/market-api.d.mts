export interface TokenMarket {
  mint: string;
  name: string | null;
  symbol: string | null;
  priceUsd: number | null;
  liquidityUsd: number | null;
  volumeUsd: number | null;
  asOf: string;
}

export type TrendingToken = Pick<TokenMarket, "mint" | "name" | "symbol" | "priceUsd" | "liquidityUsd"> & {
  pool: string;
  change24h: number | null;
};

export interface TrendingMarket {
  tokens: TrendingToken[];
  asOf: string;
}

export type ChartRange = "24h" | "7d" | "30d";
export type PricePoint = { time: number; close: number };
export interface PoolHistory {
  mint: string;
  pool: string;
  points: PricePoint[];
  asOf: string;
}

export interface MarketApi {
  review(mint: string): Promise<TokenMarket>;
  hot(): Promise<TrendingMarket>;
  chart(pool: string, mint: string | null, range: string): Promise<PoolHistory>;
}

export function createMarketApi(options?: {
  apiKey?: string;
  plan?: string;
  fetchImpl?: typeof fetch;
  now?: () => number;
}): MarketApi;

export function marketResult(
  parts: string[],
  query: URLSearchParams,
  market: MarketApi,
): Promise<{ status: number; body: TokenMarket | TrendingMarket | PoolHistory | { error: string } }>;
