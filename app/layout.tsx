import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { tagline } from "../lib/site-copy";
import { Navigation } from "./navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `SolQKit · ${tagline}`, template: "%s · SolQKit" },
  description: "Add Falcon-512 as a second signature alongside your passkey. Try the hybrid wallet demo or build with the SolQKit TypeScript SDK.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main className="frame">{children}</main>
        <footer className="frame footer">
          <span>SolQKit</span>
          <div>
            <a href="https://github.com/kunal171/solqkit-web">Web source</a>
            <Link href="/developers">Wallet SDK</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
