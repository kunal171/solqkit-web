import type { Metadata } from "next";

export const metadata: Metadata = { title: "Wallet demo" };

export default function WalletPage() {
  return (
    <section className="review-page">
      <div className="intro">
        <h1>Try the SolQKit wallet</h1>
        <p>Use the LocalNet demo to try passkey enrollment, Falcon-512 and an SPL token withdrawal with test assets.</p>
      </div>
      <section className="surface result">
        <h2>LocalNet wallet</h2>
        <p className="status">Start the wallet and validator using the setup guide. The demo runs on your own machine.</p>
        <div className="launch-actions">
          <a className="primary" href="https://github.com/kunal171/solqkit#test-the-passkey-withdrawal">Wallet setup guide</a>
          <a className="secondary" href="http://localhost:4173">Open running demo</a>
        </div>
      </section>
      <section className="surface result">
        <h2>Chrome extension</h2>
        <p className="status">Try site permissions and wallet discovery with the SolQKit reference extension.</p>
        <a className="secondary launch-actions" href="https://github.com/kunal171/solqkit#browser-extension">Extension setup guide</a>
      </section>
    </section>
  );
}
