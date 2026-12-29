
import { PAYMENT_CONFIG } from "./paymentConfig.js";

function NetworkCard({ network }) {
  return (
    <article className={`network-card ${network.className}`}>
      <div className="network-card__top">
        <div className="network-mark" aria-hidden="true">
          {network.id === "mtn" ? "M" : "A"}
        </div>
        <span className="network-label">{network.shortName}</span>
      </div>

      <h2>{network.name}</h2>

      <p className="network-description">
        Kanda hano kugira ngo ufungure USSD ya {network.shortName}.
      </p>

      <a
        className="pay-button"
        href={network.dialUrl}
        aria-label={`Fungura USSD ya ${network.name}`}
      >
        <span>Hitamo {network.shortName}</span>
        <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

export default function App() {
  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Tanga Impano - Ahabanza">
          <span className="brand-symbol" aria-hidden="true">YP</span>
          <span>Tanga Impano</span>
        </a>

        <span className="secure-note">
          <span className="secure-dot" aria-hidden="true" />
          Mobile Money
        </span>
      </header>

      <section className="hero" aria-labelledby="page-title">
        <h1 id="page-title">
          Hitamo SIM Card ugiye gukoresha uh'impano Y_Penuel
        </h1>
      </section>

      <section
        className="payment-section"
        aria-label="Hitamo uburyo bwo kwishyura"
      >
        <div className="network-grid">
          <NetworkCard network={PAYMENT_CONFIG.networks.mtn} />
          <NetworkCard network={PAYMENT_CONFIG.networks.airtel} />
        </div>
      </section>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Penuel say's you're good friend 👌</span>
        <span>So that you can give him Gift 😉😂</span>
      </footer>
    </main>
  );
}
