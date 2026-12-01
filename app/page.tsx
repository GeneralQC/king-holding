"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";

const nav = [["Portfolio overview", "#portfolio"], ["Performance", "#performance"]];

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
        <div className="eyebrow"><span className="eyebrow-line" /> KING HOLDING · WEBULL PORTFOLIO</div>
        <h1>Capital with a<br /><em>long-term conviction.</em></h1>
        <div className="hero-bottom">
          <p className="hero-copy">Independent thinking. Disciplined ownership. A patient approach to building lasting value.</p>
          <a href="#portfolio" className="text-link">Explore our portfolio <ArrowUpRight size={15} /></a>
        </div>
        <div className="hero-visual" aria-label="Cinematic footage of a modern glass office building">
          <video autoPlay muted loop playsInline preload="metadata" poster="https://images.pexels.com/videos/8783209/pexels-photo-8783209.jpeg?auto=compress&amp;dpr=1&amp;h=750&amp;w=1260">
            <source src="https://videos.pexels.com/video-files/8783209/8783209-hd_1920_1080_30fps.mp4" type="video/mp4" />
          </video>
          <div className="visual-shade" />
          <div className="visual-caption"><span>01 / ARCHITECTURE &amp; PERSPECTIVE</span><span>BUILT FOR THE LONG RUN</span></div>
        </div>
        <div className="hero-index">EST. FOR THE LONG RUN <span>INDEPENDENT · DISCIPLINED · LONG-TERM</span></div>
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
        <div className="section-kicker">02 — PERFORMANCE</div>
        <div className="performance-heading"><div><h2>Performance<br /><em>at a glance.</em></h2><p className="performance-copy">Unrealized return by current holding, calculated from Webull average cost and latest quoted price.</p></div><span className="webull-tag">● WEBULL DATA</span></div>
        <div className="performance-summary">
          <div><small>INDICATIVE PORTFOLIO RETURN</small><strong>+15.92%</strong><span>Current holdings vs. displayed average cost</span></div>
          <div><small>INDICATIVE UNREALIZED GAIN</small><strong>+$1,949</strong><span>USD · approximate, before fees and dividends</span></div>
        </div>
        <div className="chart-card"><div className="chart-title"><b>Return by holding</b><small>Unrealized return · percent · Webull snapshot 1 Dec 2026</small></div>
          {[
            { ticker: "CB", value: 24.29 },
            { ticker: "PDD", value: 4.92 },
            { ticker: "BRK.B", value: 13.18 },
            { ticker: "TME", value: 13.21 },
            { ticker: "SIRI", value: 48.93 },
            { ticker: "LEN", value: -3.26 }
          ].map(({ ticker, value }) => <div className="bar-row" key={ticker}><b>{ticker}</b><div className="bar-track"><span className={value < 0 ? "bar-negative" : "bar-positive"} style={{ width: (Math.abs(value) / 50 * 100) + "%" }} /></div><strong className={value < 0 ? "negative" : "positive"}>{value > 0 ? "+" : ""}{value.toFixed(2)}%</strong></div>)}
        </div>
        <p className="disclaimer">This is the unrealized return of currently held positions, not the account's historical time-weighted or money-weighted return. Closed positions, dividends, fees, deposits, and withdrawals are excluded. Historical compounding (CAGR) will be displayed when complete account history is available.</p>
      </section>


      <footer id="contact">
        <div className="footer-top">
          <div className="brand footer-brand"><span className="brand-mark">K</span><span>KING <i>HOLDING</i></span></div>
          <div className="footer-message">Capital allocated<br />with conviction.</div>
          <a className="footer-contact" href="https://x.com/b_phirawat" target="_blank" rel="noreferrer">X / @b_phirawat <ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} KING HOLDING</span><span>LONG-TERM CAPITAL · DISCIPLINED OWNERSHIP</span><span>THAILAND</span></div>
        <p className="footer-disclaimer">This website is for informational purposes only and does not constitute investment advice, an offer, or a solicitation to buy or sell securities.</p>
      </footer>
    </main>
  );
}
