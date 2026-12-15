import type { Metadata } from "next";
import Link from "next/link";
import { extensionExample, sdkDocs, sdkDownload, sdkRelease, starterDemo, walletRepo } from "../../lib/wallet-links";

export const metadata: Metadata = { title: "Falcon-512 wallet SDK" };

export default function DevelopersPage() {
  return (
    <section className="review-page">
      <div className="intro">
        <h1>Build with Falcon-512 approvals</h1>
        <p>Use the TypeScript SDK to create passkey wallets and offer opt-in post-quantum signing. Hybrid withdrawals require both signatures.</p>
      </div>
      <section className="surface">
        <h2>TypeScript SDK</h2>
        <p className="status">Install the SDK for wallet enrollment, Falcon-512 activation, and SPL token withdrawals.</p>
        <pre className="code-block"><code>npm install {sdkDownload}</code></pre>
        <div className="launch-actions">
          <a className="primary" href={sdkDocs}>Read the install guide</a>
          <a className="secondary" href={sdkRelease}>SDK release</a>
        </div>
      </section>
      <section className="surface">
        <h2>Next.js wallet starter</h2>
        <p className="status">Create a passkey wallet on Devnet and approve a test token withdrawal.</p>
        <div className="launch-actions">
          <a className="primary" href={starterDemo}>Open the Devnet starter</a>
          <a className="secondary" href={walletRepo + "/tree/main/examples/nextjs-wallet"}>Starter source</a>
        </div>
      </section>
      <section id="chrome-demo" className="surface result">
        <h2>Chrome extension example</h2>
        <p className="status">The <code>solqkit/extension</code> entry point provides the Wallet Standard connector. From the SDK folder, start the two local test apps.</p>
        <pre className="code-block"><code>npm run demo:extension</code></pre>
        <p className="status">Load the <Link href="/wallet#chrome-extension">extension demo</Link> and connect from <a href="http://localhost:4174">localhost:4174</a>. The second test app at <a href="http://localhost:4175">localhost:4175</a> requests its own permission.</p>
        <p className="status">For a withdrawal, start the <a href={walletRepo + "#browser-extension"}>LocalNet wallet demo</a>, enable Falcon, and link the wallet to the extension.</p>
        <div className="launch-actions">
          <a className="secondary" href={extensionExample}>Extension example source</a>
        </div>
      </section>
    </section>
  );
}
