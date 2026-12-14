import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Navigation } from "./navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SolQKit · A passkey wallet for Solana", template: "%s · SolQKit" },
  description: "Try SolQKit’s passkey wallet, review Solana tokens, and explore trending markets.",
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
