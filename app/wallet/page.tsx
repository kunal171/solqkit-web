import type { Metadata } from "next";
import Link from "next/link";
import { extensionDownload, extensionRelease, walletRepo } from "../../lib/wallet-links";

export const metadata: Metadata = { title: "Falcon-512 wallet demo" };

export default function WalletPage() {
  return (
    <section className="review-page">
      <div className="intro">
        <h1>Try hybrid wallet approvals</h1>
        <p>Enroll a passkey, enable Falcon-512, and approve a test token withdrawal with both signatures.</p>
      </div>
      <section id="hybrid-demo" className="surface result">
        <h2>LocalNet wallet</h2>
        <p className="status">Start the wallet and validator using the setup guide. The demo runs on your own machine.</p>
        <div className="launch-actions">
          <a className="primary" href={walletRepo + "#test-the-passkey-withdrawal"}>Wallet setup guide</a>
          <a className="secondary" href="http://localhost:4173">Open running demo</a>
        </div>
      </section>
      <section id="chrome-extension" className="surface result">
        <h2>Chrome extension demo</h2>
        <p className="status">Connect to a local test app and approve a LocalNet token withdrawal with your passkey and Falcon key.</p>
        <div className="launch-actions">
          <a className="primary" href={extensionDownload}>Download Chrome demo ZIP</a>
          <a className="secondary" href={extensionRelease}>Release notes</a>
        </div>
        <ol className="install-steps">
          <li>Extract the ZIP and open <code>chrome://extensions</code> in Chrome.</li>
          <li>Enable <strong>Developer mode</strong> and choose <strong>Load unpacked</strong>.</li>
          <li>Select the <code>solqkit-chrome-demo</code> folder containing <code>manifest.json</code>.</li>
        </ol>
        <p className="status">Follow the <Link href="/developers#chrome-demo">local demo setup</Link> to connect the wallet and try a withdrawal.</p>
      </section>
    </section>
  );
}
