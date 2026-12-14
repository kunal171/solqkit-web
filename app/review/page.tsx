import type { Metadata } from "next";
import { TokenReview } from "../token-review";

export const metadata: Metadata = { title: "Token Review" };
const exampleMint = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";

export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ mint?: string | string[] }> }) {
  const { mint } = await searchParams;
  const initialMint = typeof mint === "string" && mint.length <= 44 ? mint : exampleMint;
  return <TokenReview key={initialMint} initialMint={initialMint} />;
}
