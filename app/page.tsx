"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

type DailyPoint = { date: string; king: number; spy: number };
type MarketData = {
  asOf: string;
  baseDate: string;
  generatedAt: string;
  methodology: string;
  symbols: Record<string, { close: number; previousClose: number }>;
  performance: DailyPoint[];
};

const nav = [["Portfolio", "#portfolio"], ["Performance", "#performance"]];
const holdings = [
  { ticker: "CB", name: "Chubb Limited", weight: 29.21, domain: "chubb.com" },
  { ticker: "PDD", name: "PDD Holdings", weight: 16.76, domain: "pddholdings.com" },
  { ticker: "BRK.B", name: "Berkshire Hathaway", weight: 16.17, domain: "berkshirehathaway.com", symbol: "BRK-B" },
  { ticker: "TME", name: "Tencent Music Entertainment", weight: 13.51, domain: "tencentmusic.com" },
  { ticker: "SIRI", name: "Sirius XM Holdings", weight: 12.70, domain: "siriusxm.com" },
  { ticker: "LEN", name: "Lennar Corporation", weight: 11.66, domain: "lennar.com" }
];
const formatDate = (date: string) => new Date(date + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const pct = (value: number) => `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [market, setMarket] = useState<MarketData | null>(null);
  const [marketError, setMarketError] = useState("");
  useEffect(() => {
    let active = true;
    fetch("/data/market-history.json", { cache: "no-store" })
      .then(async response => {
        if (!response.ok) throw new Error("Daily market data is not available yet.");
        return response.json();
      })
      .then(data => { if (active) setMarket(data); })
      .catch(error => { if (active) setMarketError(error instanceof Error ? error.message : "Unable to load market data."); });
    return () => { active = false; };
  }, []);

  const monthlyPerformance = useMemo(() => {
    if (!market?.performance?.length) return [];
    const monthEnds = new Map<string, DailyPoint>();
    for (const point of market.performance) monthEnds.set(point.date.slice(0, 7), point);
    return [...monthEnds.values()];
  }, [market]);
  const latest = market?.performance?.at(-1);
  const kingReturn = latest?.king ?? null;
  const spyReturn = latest?.spy ?? null;
  const spread = kingReturn !== null && spyReturn !== null ? kingReturn - spyReturn : null;
  const minValue = Math.min(0, ...monthlyPerformance.flatMap(p => [p.king, p.spy]));
  const maxValue = Math.max(0, ...monthlyPerformance.flatMap(p => [p.king, p.spy]));
  const chartMin = Math.floor((minValue - 2) / 5) * 5;
  const chartMax = Math.ceil((maxValue + 2) / 5) * 5;
  const chartX = (index: number) => 48 + (index * 704) / Math.max(1, monthlyPerformance.length - 1);
  const chartY = (value: number) => 18 + ((chartMax - value) / Math.max(1, chartMax - chartMin)) * 214;
  const linePath = (key: "king" | "spy") => monthlyPerformance.map((point, index) => `${index === 0 ? "M" : "L"} ${chartX(index)} ${chartY(point[key])}`).join(" ");

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="KING LONG home"><span className="brand-mark">K</span><span>KING <i>LONG</i></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Contact <ArrowUpRight size={14} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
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
          <div className="hero-note">PORTFOLIO INFORMATION · {market ? `UPDATED ${formatDate(market.asOf).toUpperCase()}` : "MARKET DATA LOADING"} <span>SCROLL TO EXPLORE ↓</span></div>
        </div>
      </section>

      <section className="portfolio section" id="portfolio">
        <div className="section-heading">
          <div><div className="section-title-line"><div className="section-kicker">01 / PORTFOLIO</div><h2>Portfolio overview</h2></div></div>
          <span className="muted-note">Market close · {market ? formatDate(market.asOf) : "Loading…"}</span>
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
                    <span className="company-logo"><b>{item.ticker.slice(0, 2)}</b><img src={`https://www.google.com/s2/favicons?domain=${item.domain}&sz=128`} alt="" onError={(event) => { event.currentTarget.style.display = "none"; }} /></span>
                    <span className="legend-company"><b>{item.ticker}</b><small>{item.name}</small></span>
                    <strong>{item.weight.toFixed(2)}%</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="returns-panel">
            <div className="combined-performance"><small>COMPOUNDED PORTFOLIO RETURN · DAILY CLOSE</small><strong className={kingReturn === null ? "" : kingReturn >= 0 ? "positive" : "negative"}>{kingReturn === null ? "—" : pct(kingReturn)}</strong><span>{market ? `Since ${formatDate(market.baseDate)} · Updated ${formatDate(market.asOf)}` : marketError || "Waiting for daily market data"}</span></div>
            <div className="visual-label">LATEST DAILY CLOSE · USD</div>
            <div className="returns-caption">Price change versus previous trading close</div>
            {holdings.map(item => {
              const quote = market?.symbols?.[item.symbol ?? item.ticker];
              const change = quote ? (quote.close / quote.previousClose - 1) * 100 : null;
              return <div className="holding-return" key={item.ticker}>
                <div className="holding-return-top"><b>{item.ticker}</b><strong className={change === null ? "" : change < 0 ? "negative" : "positive"}>{change === null ? "—" : pct(change)}</strong></div>
                <div className="return-track"><span className={change !== null && change < 0 ? "return-negative" : "return-positive"} style={{ width: (change === null ? 0 : Math.min(100, Math.abs(change) * 12)) + "%" }} /></div>
              </div>;
            })}
          </div>
        </div>
        <p className="disclaimer">Daily closing prices are sourced from Yahoo Finance. Portfolio return is a daily compounded weighted-index proxy using the displayed portfolio weights; it is not actual account performance and does not represent a fixed-share portfolio. Prices and returns are shown only when all six holdings have a common trading date.</p>
      </section>

      <section className="performance section" id="performance">
        <div className="section-heading">
          <div className="section-title-line"><div className="section-kicker">02 / PERFORMANCE</div><h2>Performance vs. benchmark</h2></div>
          <span className="muted-note">{market ? `${formatDate(market.baseDate)} – ${formatDate(market.asOf)} · daily closes` : "Daily closes"}</span>
        </div>
        <div className="performance-intro"><p>Daily compounded weighted portfolio return compared with the S&amp;P 500, represented by SPY.</p><span className="webull-tag">SOURCE · YAHOO FINANCE DAILY CLOSE</span></div>
        <div className="performance-grid">
          <div className="performance-card"><small>KING LONG · COMPOUNDED RETURN</small><strong className={kingReturn === null ? "return-unavailable" : kingReturn >= 0 ? "positive" : "negative"}>{kingReturn === null ? "N/A" : pct(kingReturn)}</strong><span>{market ? `Through ${formatDate(market.asOf)}` : marketError || "Daily data unavailable"}</span></div>
          <div className="performance-card"><small>S&amp;P 500 · SPY PRICE RETURN</small><strong className={spyReturn === null ? "return-unavailable" : spyReturn >= 0 ? "positive" : "negative"}>{spyReturn === null ? "N/A" : pct(spyReturn)}</strong><span>{market ? `Through ${formatDate(market.asOf)}` : "Waiting for data"}</span></div>
          <div className="performance-card"><small>RELATIVE PERFORMANCE</small><strong className={spread === null ? "return-unavailable" : spread >= 0 ? "positive" : "negative"}>{spread === null ? "N/A" : pct(spread)}</strong><span>Difference in cumulative price return</span></div>
        </div>
        <div className="performance-chart">
          <div className="performance-chart-heading"><b>Monthly cumulative performance</b><span>Price return · USD · Base: {market ? formatDate(market.baseDate) : "—"} = 0%</span></div>
          {monthlyPerformance.length > 1 ? <div className="line-chart-wrap">
            <svg className="line-chart" viewBox="0 0 800 280" role="img" aria-label="Monthly cumulative performance comparing KING LONG with SPY">
              {Array.from({ length: 5 }, (_, i) => chartMin + ((chartMax - chartMin) * i) / 4).map(tick => <g key={tick}><line x1="48" x2="752" y1={chartY(tick)} y2={chartY(tick)} className="chart-gridline" /><text x="37" y={chartY(tick)+4} textAnchor="end" className="chart-axis-label">{tick.toFixed(0)}%</text></g>)}
              <path d={linePath("spy")} className="chart-line chart-line-spy" />
              <path d={linePath("king")} className="chart-line chart-line-king" />
              {monthlyPerformance.map((point,index) => <g key={point.date}><circle cx={chartX(index)} cy={chartY(point.spy)} r="3.5" className="chart-dot chart-dot-spy" /><circle cx={chartX(index)} cy={chartY(point.king)} r="3.5" className="chart-dot chart-dot-king" /><text x={chartX(index)} y="258" textAnchor="middle" className="chart-axis-label">{new Date(point.date + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", year: "2-digit", timeZone: "UTC" })}</text></g>)}
            </svg>
          </div> : <p className="disclaimer">{marketError || "Daily performance history will appear after the first successful market-data update."}</p>}
          <div className="line-chart-legend"><span><i className="legend-line legend-line-king" /> KING LONG <b className={kingReturn !== null && kingReturn < 0 ? "negative" : "positive"}>{kingReturn === null ? "N/A" : pct(kingReturn)}</b></span><span><i className="legend-line legend-line-spy" /> SPY <b className={spyReturn !== null && spyReturn < 0 ? "negative" : "positive"}>{spyReturn === null ? "N/A" : pct(spyReturn)}</b></span></div>
          {spread !== null && <div className="performance-spread">{spread >= 0 ? "Outperformed" : "Underperformed"} benchmark by <strong>{Math.abs(spread).toFixed(2)} percentage points</strong></div>}
        </div>
        <p className="disclaimer">{market?.methodology ?? "The performance series is calculated from daily closing prices, with portfolio weights fixed at the published allocation. It compounds the weighted daily returns and compares the result with SPY price return; dividends, fees, taxes, FX, deposits, withdrawals and changes in actual share quantities are excluded."}</p>
      </section>
      <footer id="contact">
        <div className="footer-top"><div className="brand footer-brand"><span className="brand-mark">K</span><span>KING <i>LONG</i></span></div><div className="footer-message">Capital allocated<br />with conviction.</div><a className="footer-contact" href="https://x.com/b_phirawat" target="_blank" rel="noreferrer">X / @b_phirawat <ArrowUpRight size={15} /></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} KING LONG</span><span>LONG-TERM CAPITAL · DISCIPLINED OWNERSHIP</span><span>THAILAND</span></div>
        <p className="footer-disclaimer">This website is for informational purposes only and does not constitute investment advice, an offer, or a solicitation to buy or sell securities.</p>
      </footer>
    </main>
  );
}
