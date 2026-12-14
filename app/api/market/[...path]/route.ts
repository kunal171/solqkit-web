import "server-only";
import { createMarketApi, marketResult } from "../../../../lib/market-api.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const market = createMarketApi({
  apiKey: process.env.COINGECKO_API_KEY,
  plan: process.env.COINGECKO_API_PLAN,
});

export async function GET(request: Request, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  const { status, body } = await marketResult(path, new URL(request.url).searchParams, market);
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}
