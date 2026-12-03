"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";

const nav = [["Portfolio", "#portfolio"], ["Performance", "#performance"]];

type MarketSnapshot = { marketDate: string; updatedAt: string; source: string; portfolioReturnPct: number; holdings: { ticker: string; dailyChangePct: number; unrealizedReturnPct: number; weightPct: number }[] };
const holdings = [
  { ticker: "CB", name: "Chubb Limited", sector: "Insurance", weight: 29.21, value: 24.29, domain: "chubb.com" },
  { ticker: "PDD", name: "PDD Holdings", sector: "E-commerce", weight: 16.76, value: 4.92, domain: "pddholdings.com" },
  { ticker: "BRK.B", name: "Berkshire Hathaway", sector: "Diversified holding company", weight: 16.17, value: 13.18, domain: "berkshirehathaway.com" },
  { ticker: "TME", name: "Tencent Music Entertainment", sector: "Music streaming & entertainment", weight: 13.51, value: 13.21, domain: "tencentmusic.com" },
  { ticker: "SIRI", name: "Sirius XM Holdings", sector: "Audio entertainment", weight: 12.70, value: 48.93, domain: "siriusxm.com" },
  { ticker: "LEN", name: "Lennar Corporation", sector: "Homebuilding", weight: 11.66, value: -3.26, domain: "lennar.com" }
];


const monthlyPerformance = [
  { month: "Dec ’25", king: 0.00, spy: 0.00 },
  { month: "Jan", king: -2.98, spy: 1.47 },
  { month: "Feb", king: -0.81, spy: 0.60 },
  { month: "Mar", king: -12.69, spy: -4.37 },
  { month: "Apr", king: -11.09, spy: 5.68 },
  { month: "May", king: -13.99, spy: 11.24 },
  { month: "Jun", king: -13.55, spy: 10.09 },
  { month: "Jul", king: -9.86, spy: 10.13 },
  { month: "Aug", king: -13.50, spy: 13.08 },
  { month: "Sep", king: -17.31, spy: 12.71 },
  { month: "Oct", king: -10.52, spy: 11.69 },
  { month: "Nov", king: -3.82, spy: 8.32 },
];
const chartX = (index: number) => 48 + (index * 704) / (monthlyPerformance.length - 1);
const chartY = (value: number) => 18 + ((15 - value) / 35) * 214;
const linePath = (key: "king" | "spy") => monthlyPerformance.map((point, index) => `${index === 0 ? "M" : "L"} ${chartX(index)} ${chartY(point[key])}`).join(" ");

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [marketSnapshot, setMarketSnapshot] = useState<MarketSnapshot | null>(null);

  useEffect(() => {
    fetch("/api/market-snapshot", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => { if (data?.marketDate && Array.isArray(data.holdings)) setMarketSnapshot(data); })
      .catch(() => setMarketSnapshot(null));
  }, []);

  const snapshotFor = (ticker: string) => marketSnapshot?.holdings.find((item) => item.ticker === ticker);
  const allocationGradient = marketSnapshot ? (() => {
    const colors = ["#9bbbd4", "#7599b5", "#587b98", "#42627e", "#b5c7d5", "#344b60"];
    let cumulative = 0;
    return `conic-gradient(${marketSnapshot.holdings.map((item, index) => {
      const start = cumulative;
      cumulative += item.weightPct;
      return `${colors[index]} ${start}% ${cumulative}%`;
    }).join(", ")})`;
  })() : "conic-gradient(#9bbbd4 0% 29.21%, #7599b5 29.21% 45.97%, #587b98 45.97% 62.14%, #42627e 62.14% 75.65%, #b5c7d5 75.65% 88.35%, #344b60 88.35% 100%)";

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="KING LONG home">
          <span className="brand-mark">K</span>
          <span>KING <i>LONG</i></span>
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
            <div className="eyebrow">KING LONG <span className="eyebrow-divider">/</span> INVESTMENT PORTFOLIO</div>
            <h1>LONG-TERM<br /><em>CONVICTION.</em></h1>
            <p className="hero-copy">Independent thinking. Disciplined ownership. A patient approach to building lasting value.</p>
            <a href="#portfolio" className="text-link">Explore portfolio <ArrowUpRight size={15} /></a>
          </div>
          <div className="hero-note">PORTFOLIO INFORMATION · {marketSnapshot ? `CLOSING DATA ${marketSnapshot.marketDate}` : "AWAITING VERIFIED CLOSING DATA"} <span>SCROLL TO EXPLORE ↓</span></div>
        </div>
      </section>


      <section className="portfolio section" id="portfolio">
        <div className="section-heading">
          <div>
            <div className="section-title-line"><div className="section-kicker">01 / PORTFOLIO</div><h2>Portfolio overview</h2></div>
          </div>
          <span className="muted-note">{marketSnapshot ? `Closing data · ${marketSnapshot.marketDate}` : "Closing data unavailable"}</span>
        </div>
        <div className="portfolio-visual">
          <div className="allocation-panel">
            <div className="visual-label">PORTFOLIO ALLOCATION</div>
            <div className="allocation-content">
              <div className="donut-chart" role="img" aria-label="Portfolio allocation by holding" style={{ background: allocationGradient }}>
                <div className="donut-center"><small>HOLDINGS</small><strong>06</strong><span>COMPANIES</span></div>
              </div>
              <div className="allocation-legend">
                {holdings.map((item, index) => (
                  <div className="legend-item" key={item.ticker}>
                    <span className="legend-swatch" style={{ background: ["#9bbbd4", "#7599b5", "#587b98", "#42627e", "#b5c7d5", "#344b60"][index] }} />
                    <span className="company-logo"><b>{item.ticker.slice(0, 2)}</b><img src={`https://www.google.com/s2/favicons?domain=${item.domain}&sz=128`} alt="" onError={(event) => { event.currentTarget.style.display = "none"; }} /></span>
                    <span className="legend-company"><b>{item.ticker}</b><small>{item.name}</small></span>
                    <strong>{snapshotFor(item.ticker)?.weightPct.toFixed(2) ?? "—"}{snapshotFor(item.ticker) ? "%" : ""}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="returns-panel">
            <div className="combined-performance"><small>INDICATIVE PORTFOLIO RETURN</small><strong>{marketSnapshot ? `${marketSnapshot.portfolioReturnPct > 0 ? "+" : ""}${marketSnapshot.portfolioReturnPct.toFixed(2)}%` : "—"}</strong><span>{marketSnapshot ? `Calculated from confirmed closing prices · ${marketSnapshot.marketDate}` : "Awaiting a validated Webull positions export and closing prices"}</span></div>
            <div className="visual-label">UNREALIZED RETURN BY HOLDING</div>
            <div className="returns-caption">Return versus average cost · Recalculated from latest confirmed close</div>
            {holdings.map((item) => {
              const daily = snapshotFor(item.ticker);
              return (
                <div className="holding-return" key={item.ticker}>
                  <div className="holding-return-top"><b>{item.ticker} <span className="muted-note">{daily ? `Daily ${daily.dailyChangePct > 0 ? "+" : ""}${daily.dailyChangePct.toFixed(2)}% · Close confirmed` : "Closing data unavailable"}</span></b><strong className={daily ? (daily.unrealizedReturnPct < 0 ? "negative" : "positive") : "return-unavailable"}>{daily ? `${daily.unrealizedReturnPct > 0 ? "+" : ""}${daily.unrealizedReturnPct.toFixed(2)}%` : "N/A"}</strong></div>
                  <div className="return-track"><span className={daily && daily.unrealizedReturnPct < 0 ? "return-negative" : "return-positive"} style={{ width: daily ? (Math.min(Math.abs(daily.unrealizedReturnPct), 50) / 50 * 100) + "%" : "0%" }} /></div>
                </div>
              );
            })}
          </div>
        </div>
        <p className="disclaimer">Closing prices and daily returns are shown only after a complete six-holding Webull export has been validated. Portfolio weights and unrealized return are calculated server-side from position quantities and average costs; private quantities, cost basis, account identifiers and cash balances are never published. {marketSnapshot ? `Source: ${marketSnapshot.source} · Updated ${new Date(marketSnapshot.updatedAt).toLocaleString("en-GB", { timeZone: "Asia/Bangkok" })} Bangkok time.` : "No verified closing-price snapshot is currently published."}</p>
      </section>

      <section className="performance section" id="performance">
        <div className="section-heading">
          <div className="section-title-line"><div className="section-kicker">02 / PERFORMANCE</div><h2>Performance vs. benchmark</h2></div>
          <span className="muted-note">31 Dec 2025 – 30 Nov 2026 · monthly closes</span>
        </div>
        <div className="performance-intro"><p>Year-to-date comparison against the S&amp;P 500, represented by SPY.</p><span className="webull-tag">SOURCE · WEBULL HISTORICAL DAILY CLOSE</span></div>
        <div className="performance-grid">
          <div className="performance-card"><small>ACTUAL ACCOUNT RETURN</small><strong className="return-unavailable">N/A</strong><span>Complete account transaction history is not available for this period.</span></div>
          <div className="performance-card"><small>HYPOTHETICAL CURRENT-HOLDINGS RETURN</small><strong className="negative">−3.82%</strong><span>Assumes today’s share quantities were held from 2 January 2026.</span></div>
          <div className="performance-card"><small>S&amp;P 500 · SPY PROXY</small><strong className="positive">+8.32%</strong><span>SPY price change over the same period.</span></div>
        </div>
        <div className="performance-chart">
          <div className="performance-chart-heading"><b>Monthly cumulative performance</b><span>Price return · USD · Base: 31 Dec 2025 = 0%</span></div>
          <div className="line-chart-wrap">
            <svg className="line-chart" viewBox="0 0 800 280" role="img" aria-label="Monthly cumulative performance comparing KING hypothetical holdings with SPY">
              {[-15,-10,-5,0,5,10,15].map((tick) => <g key={tick}><line x1="48" x2="752" y1={chartY(tick)} y2={chartY(tick)} className="chart-gridline" /><text x="37" y={chartY(tick)+4} textAnchor="end" className="chart-axis-label">{tick}%</text></g>)}
              <path d={linePath("spy")} className="chart-line chart-line-spy" />
              <path d={linePath("king")} className="chart-line chart-line-king" />
              {monthlyPerformance.map((point,index) => <g key={point.month}><circle cx={chartX(index)} cy={chartY(point.spy)} r="3.5" className="chart-dot chart-dot-spy" /><circle cx={chartX(index)} cy={chartY(point.king)} r="3.5" className="chart-dot chart-dot-king" /><text x={chartX(index)} y="258" textAnchor="middle" className="chart-axis-label">{point.month}</text></g>)}
            </svg>
          </div>
          <div className="line-chart-legend"><span><i className="legend-line legend-line-king" /> KING* <b className="negative">−3.82%</b></span><span><i className="legend-line legend-line-spy" /> SPY <b className="positive">+8.32%</b></span></div>
          <div className="performance-spread">Underperformed benchmark by <strong>12.14 percentage points</strong></div>
        </div>
        <p className="disclaimer">*Hypothetical fixed-quantity basket using current Webull holdings: CB, PDD, SIRI, BRK.B, LEN and TME. This is not the account’s actual return and does not reflect historical purchases, sales, deposits, withdrawals, dividends, fees or FX effects. SPY is used as a price-return proxy for the S&amp;P 500; distributions are excluded. Monthly closing prices: 31 December 2025 to 30 November 2026. The fixed-quantity basket is revalued at each month-end using current disclosed share quantities.</p>
      </section>
      <footer id="contact">
        <div className="footer-top">
          <div className="brand footer-brand"><span className="brand-mark">K</span><span>KING <i>LONG</i></span></div>
          <div className="footer-message">Capital allocated<br />with conviction.</div>
          <a className="footer-contact" href="https://x.com/b_phirawat" target="_blank" rel="noreferrer">X / @b_phirawat <ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} KING LONG</span><span>LONG-TERM CAPITAL · DISCIPLINED OWNERSHIP</span><span>THAILAND</span></div>
        <p className="footer-disclaimer">This website is for informational purposes only and does not constitute investment advice, an offer, or a solicitation to buy or sell securities.</p>
      </footer>
    </main>
  );
}
