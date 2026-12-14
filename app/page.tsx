import Image from "next/image";
import Link from "next/link";

const tools = [
  { href: "/wallet", title: "Wallet demo", description: "Create a passkey wallet and approve a test withdrawal with Falcon-512." },
  { href: "/review", title: "Token Review", description: "Look up the exact Solana mint and see its price and liquidity." },
  { href: "/hot", title: "Hot Tokens", description: "Explore trending Solana tokens with CoinGecko prices and charts." },
];

export default function Home() {
  return (
    <>
      <section className="wallet-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">A Solana wallet built around your passkey.</h1>
          <p>Review what you send and add Falcon-512 as a second approval for sensitive actions.</p>
          <div className="hero-actions">
            <Link href="/wallet" className="primary">Try the wallet demo</Link>
            <Link href="/review" className="secondary">Review a token</Link>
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
            <p>Wallet approvals</p>
            <dl>
              <div><dt>Passkey</dt><dd>Required</dd></div>
              <div><dt>Falcon-512</dt><dd>Optional</dd></div>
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
