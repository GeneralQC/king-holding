"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";

const nav = [
  ["Philosophy", "#philosophy"],
  ["Portfolio", "#portfolio"],
  ["Performance", "#performance"],
  ["Journal", "#journal"]
];

const portfolioAsOf = "1 December 2026";
const holdings = [
  { ticker: "CB", name: "Chubb Limited", sector: "Insurance", weight: "29.21%" },
  { ticker: "PDD", name: "PDD Holdings", sector: "E-commerce", weight: "16.76%" },
  { ticker: "BRK.B", name: "Berkshire Hathaway", sector: "Diversified holding company", weight: "16.17%" },
  { ticker: "TME", name: "Tencent Music Entertainment", sector: "Music streaming & entertainment", weight: "13.51%" },
  { ticker: "SIRI", name: "Sirius XM Holdings", sector: "Audio entertainment", weight: "12.70%" },
  { ticker: "LEN", name: "Lennar Corporation", sector: "Homebuilding", weight: "11.66%" }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="KING HOLDING home">
          <span className="brand-mark">K</span>
          <span>KING <i>HOLDING</i></span>
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Contact <ArrowUpRight size={14} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero">
        <div className="eyebrow"><span className="eyebrow-line" /> PRIVATE INVESTMENT HOLDING</div>
        <h1>Capital with a<br /><em>long-term conviction.</em></h1>
        <div className="hero-bottom">
          <p className="hero-copy">Independent thinking. Disciplined ownership. A patient approach to building lasting value.</p>
          <a href="#philosophy" className="text-link">Discover our approach <ArrowUpRight size={15} /></a>
        </div>
        <div className="hero-index">EST. FOR THE LONG RUN <span>01 / 04</span></div>
      </section>

      <section className="intro section" id="philosophy">
        <div className="section-kicker">01 — OUR PHILOSOPHY</div>
        <div className="intro-content">
          <h2>Ownership is a<br />long-term commitment.</h2>
          <div className="intro-text">
            <p>Our approach is grounded in business quality, intrinsic value, and disciplined capital allocation. We focus on understanding what we own rather than predicting every market movement.</p>
            <p>We believe thoughtful research and patience are essential advantages in the pursuit of sustainable long-term returns.</p>
          </div>
        </div>
      </section>

      <section className="portfolio section" id="portfolio">
        <div className="section-heading">
          <div>
            <div className="section-kicker">02 — SELECTED HOLDINGS</div>
            <h2>Portfolio overview</h2>
          </div>
          <span className="muted-note">As of {portfolioAsOf}</span>
        </div>
        <div className="portfolio-table">
          <div className="table-row table-head"><span>Company</span><span>Business</span><span>Portfolio weight</span></div>
          {holdings.map((item) => (
            <div className="table-row" key={item.ticker}>
              <span><b>{item.ticker}</b><small>{item.name}</small></span>
              <span>{item.sector}</span>
              <span className="weight">{item.weight}</span>
            </div>
          ))}
        </div>
        <p className="disclaimer">Portfolio weights are calculated from the latest available Webull position quantities and quoted prices retrieved for this update, then normalized across the six disclosed holdings. Share quantities, cost basis, account identifiers, cash balances, and personal account details are not displayed. Figures may change with market prices and account activity.</p>
      </section>

      <section className="performance section" id="performance">
        <div className="section-kicker">03 — PERFORMANCE</div>
        <div className="performance-grid">
          <div>
            <h2>Progress measured<br /><em>with discipline.</em></h2>
            <p className="performance-copy">Investment performance will be reported periodically, with a focus on transparency and consistency.</p>
          </div>
          <div className="performance-panel">
            <div className="panel-label">CURRENT HOLDINGS SNAPSHOT</div>
            <div className="panel-value">—<small>%</small></div>
            <div className="panel-foot"><span>Current unrealized return</span><span>+15.92% indicative</span></div>
            <div className="panel-rule" />
            <p>Current positions versus displayed average cost. Indicative only; excludes realized trades, dividends, fees, and external cash flows. Historical CAGR will be added when sufficient account history is available.</p>
          </div>
        </div>
      </section>

      <section className="journal section" id="journal">
        <div className="section-heading">
          <div>
            <div className="section-kicker">04 — INVESTMENT JOURNAL</div>
            <h2>Research & perspectives</h2>
          </div>
          <span className="muted-note">Notes on businesses and capital</span>
        </div>
        <div className="journal-empty">
          <span className="journal-number">01</span>
          <div><h3>Thoughtful analysis takes time.</h3><p>Investment theses and research notes will appear here when ready to share.</p></div>
          <ChevronDown className="journal-arrow" size={18} />
        </div>
      </section>

      <footer id="contact">
        <div className="footer-top">
          <div className="brand footer-brand"><span className="brand-mark">K</span><span>KING <i>HOLDING</i></span></div>
          <div className="footer-message">Capital allocated<br />with conviction.</div>
          <a className="footer-contact" href="https://x.com/" target="_blank" rel="noreferrer">Connect on X <ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} KING HOLDING</span><span>LONG-TERM CAPITAL · DISCIPLINED OWNERSHIP</span><span>THAILAND</span></div>
        <p className="footer-disclaimer">This website is for informational purposes only and does not constitute investment advice, an offer, or a solicitation to buy or sell securities.</p>
      </footer>
    </main>
  );
}
