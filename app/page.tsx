"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";

const nav = [["Portfolio overview", "#portfolio"], ["Performance", "#performance"]];

const portfolioAsOf = "1 December 2026";
const holdings = [
  { ticker: "CB", name: "Chubb Limited", sector: "Insurance", weight: 29.21, value: 24.29, domain: "chubb.com" },
  { ticker: "PDD", name: "PDD Holdings", sector: "E-commerce", weight: 16.76, value: 4.92, domain: "pddholdings.com" },
  { ticker: "BRK.B", name: "Berkshire Hathaway", sector: "Diversified holding company", weight: 16.17, value: 13.18, domain: "berkshirehathaway.com" },
  { ticker: "TME", name: "Tencent Music Entertainment", sector: "Music streaming & entertainment", weight: 13.51, value: 13.21, domain: "tencentmusic.com" },
  { ticker: "SIRI", name: "Sirius XM Holdings", sector: "Audio entertainment", weight: 12.70, value: 48.93, domain: "siriusxm.com" },
  { ticker: "LEN", name: "Lennar Corporation", sector: "Homebuilding", weight: 11.66, value: -3.26, domain: "lennar.com" }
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
        <div className="hero-visual" aria-label="Modern glass office building">
          <video autoPlay muted loop playsInline preload="metadata" poster="https://images.pexels.com/videos/8783209/pexels-photo-8783209.jpeg?auto=compress&amp;dpr=1&amp;h=750&amp;w=1260">
            <source src="https://videos.pexels.com/video-files/8783209/8783209-hd_1920_1080_30fps.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay" />
          <div className="hero-copy-column">
            <div className="eyebrow">KING HOLDING <span className="eyebrow-divider">/</span> INVESTMENT PORTFOLIO</div>
            <h1>LONG-TERM<br /><em>CONVICTION.</em></h1>
            <p className="hero-copy">Independent thinking. Disciplined ownership. A patient approach to building lasting value.</p>
            <a href="#portfolio" className="text-link">Explore portfolio <ArrowUpRight size={15} /></a>
          </div>
          <div className="hero-note">PORTFOLIO INFORMATION · UPDATED 1 DECEMBER 2026 <span>SCROLL TO EXPLORE ↓</span></div>
        </div>
      </section>


      <section className="portfolio section" id="portfolio">
        <div className="section-heading">
          <div>
            <div className="section-title-line"><div className="section-kicker">01 / PORTFOLIO</div><h2>Portfolio overview</h2></div>
          </div>
          <span className="muted-note">As of {portfolioAsOf}</span>
        </div>
        <div className="portfolio-visual">
          <div className="allocation-panel">
            <div className="visual-label">PORTFOLIO ALLOCATION</div>
            <div className="allocation-content">
              <div className="donut-chart" role="img" aria-label="Portfolio allocation by holding" style={{ background: "conic-gradient(#9bbbd4 0% 29.21%, #7599b5 29.21% 45.97%, #587b98 45.97% 62.14%, #42627e 62.14% 75.65%, #b5c7d5 75.65% 88.35%, #344b60 88.35% 100%)" }}>
                <div className="donut-center"><small>HOLDINGS</small><strong>06</strong><span>COMPANIES</span></div>
              </div>
              <div className="allocation-legend">
                {holdings.map((item, index) => (
                  <div className="legend-item" key={item.ticker}>
                    <span className="legend-swatch" style={{ background: ["#9bbbd4", "#7599b5", "#587b98", "#42627e", "#b5c7d5", "#344b60"][index] }} />
                    <span className="company-logo"><img src={`https://www.google.com/s2/favicons?domain=${item.domain}&sz=128`} alt="" /></span>
                    <span className="legend-company"><b>{item.ticker}</b><small>{item.name}</small></span>
                    <strong>{item.weight.toFixed(2)}%</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="returns-panel">
            <div className="visual-label">UNREALIZED RETURN BY HOLDING</div>
            <div className="returns-caption">Return versus average cost · %</div>
            {holdings.map((item) => (
              <div className="holding-return" key={item.ticker}>
                <div className="holding-return-top"><b>{item.ticker}</b><strong className={item.value < 0 ? "negative" : "positive"}>{item.value > 0 ? "+" : ""}{item.value.toFixed(2)}%</strong></div>
                <div className="return-track"><span className={item.value < 0 ? "return-negative" : "return-positive"} style={{ width: (Math.abs(item.value) / 50 * 100) + "%" }} /></div>
              </div>
            ))}
          </div>
        </div>
        <p className="disclaimer">Portfolio weights are calculated from the latest available Webull position quantities and quoted prices retrieved for this update, then normalized across the six disclosed holdings. Share quantities, cost basis, account identifiers, cash balances, and personal account details are not displayed. Figures may change with market prices and account activity.</p>
      </section>

      <section className="performance section" id="performance">
        <div className="performance-heading"><div><div className="section-title-line"><div className="section-kicker">02 / PERFORMANCE</div><h2>Portfolio performance</h2></div><p className="performance-copy">Unrealized return by current holding, calculated from Webull average cost and latest quoted price.</p></div><span className="webull-tag">● WEBULL DATA</span></div>
        <div className="performance-summary performance-summary-single">
          <div><small>INDICATIVE PORTFOLIO RETURN</small><strong>+15.92%</strong><span>Current holdings vs. displayed average cost</span></div>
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
