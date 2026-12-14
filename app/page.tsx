import Image from "next/image";
import Link from "next/link";
import { tagline } from "../lib/site-copy";

const tools = [
  { href: "/wallet#hybrid-demo", title: "Hybrid wallet demo", description: "Try a test withdrawal with a passkey and a Falcon-512 signature." },
  { href: "/review", title: "Token Review", description: "Look up the exact Solana mint and see its price and liquidity." },
  { href: "/hot", title: "Hot Tokens", description: "Explore trending Solana tokens with CoinGecko prices and charts." },
];

export default function Home() {
  return (
    <>
      <section className="wallet-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">{tagline}</h1>
          <p>Enable Falcon-512 alongside your passkey. In hybrid mode, SolQKit verifies both signatures on-chain for withdrawals.</p>
          <div className="hero-actions">
            <Link href="/wallet#hybrid-demo" className="primary">Try hybrid signing</Link>
            <Link href="/developers" className="secondary">Build with the SDK</Link>
          </div>
        </div>
        <div className="hero-media">
          <Image
            src="/wallet-hero.webp"
            alt=""
            fill
            preload
            sizes="(max-width: 760px) 100vw, 560px"
            className="hero-image"
          />
          <div className="hero-preview">
            <p>Hybrid withdrawal</p>
            <dl>
              <div><dt>Passkey</dt><dd>P-256</dd></div>
              <div><dt>Post-quantum</dt><dd>Falcon-512</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <section className="product-grid" aria-label="Explore SolQKit">
        {tools.map(({ href, title, description }) => (
          <Link href={href} className="product-card" key={href}>
            <span className="product-heading">
              <h2>{title}</h2>
              <span aria-hidden="true">↗</span>
            </span>
            <p>{description}</p>
          </Link>
        ))}
      </section>
    </>
  );
}
