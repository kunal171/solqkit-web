"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { path: "/review", label: "Token Review" },
  { path: "/hot", label: "Hot Tokens" },
  { path: "/developers", label: "Developers" },
  { path: "/wallet", label: "Try Wallet" },
];

export function Navigation() {
  const pathname = usePathname();
  return (
    <header className="header">
      <div className="frame header-row">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">Q</span>
          SolQKit
        </Link>
        <nav aria-label="Main navigation">
          {links.map(({ path, label }) => (
            <Link key={path} href={path} className={path === "/wallet" ? "nav-wallet" : undefined}
              aria-current={path === pathname ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
