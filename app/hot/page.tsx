import type { Metadata } from "next";
import { HotTokens } from "./hot-tokens";

export const metadata: Metadata = { title: "Hot Tokens" };

export default function HotPage() {
  return <HotTokens />;
}
