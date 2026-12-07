import fs from "node:fs/promises";

const symbols = ["CB", "PDD", "BRK-B", "TME", "SIRI", "LEN", "SPY"];
const weights = { CB: 29.21, PDD: 16.76, "BRK-B": 16.17, TME: 13.51, SIRI: 12.70, LEN: 11.66 };
const start = Math.floor(Date.UTC(2025, 11, 31) / 1000);
const end = Math.floor(Date.now() / 1000);

async function loadSymbol(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?period1=${start}&period2=${end}&interval=1d&events=div%2Csplits`;
  const response = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 KING-LONG-Portfolio/1.0" } });
  if (!response.ok) throw new Error(`Yahoo Finance ${symbol}: HTTP ${response.status}`);
  const json = await response.json();
  const result = json?.chart?.result?.[0];
  if (!result) throw new Error(`No chart data for ${symbol}: ${JSON.stringify(json?.chart?.error)}`);
  const timestamps = result.timestamp ?? [];
  const closes = result.indicators?.quote?.[0]?.close ?? [];
  const rows = new Map();
  timestamps.forEach((ts, i) => {
    const close = closes[i];
    if (Number.isFinite(close) && close > 0) {
      const date = new Date(ts * 1000).toISOString().slice(0, 10);
      rows.set(date, Number(close.toFixed(6)));
    }
  });
  if (rows.size < 2) throw new Error(`Insufficient daily prices for ${symbol}`);
  return rows;
}

const histories = Object.fromEntries(await Promise.all(symbols.map(async s => [s, await loadSymbol(s)])));
const commonDates = [...histories["SPY"].keys()].filter(date => symbols.every(s => histories[s].has(date))).sort();
if (commonDates.length < 2) throw new Error("Not enough overlapping daily closes across all seven symbols");

const firstDate = commonDates[0];
const performance = [];
let kingIndex = 100;
let spyIndex = 100;
for (let i = 0; i < commonDates.length; i++) {
  const date = commonDates[i];
  if (i > 0) {
    let weightedDailyReturn = 0;
    for (const [symbol, weight] of Object.entries(weights)) {
      const prev = histories[symbol].get(commonDates[i - 1]);
      const current = histories[symbol].get(date);
      weightedDailyReturn += (weight / 100) * (current / prev - 1);
    }
    kingIndex *= 1 + weightedDailyReturn;
    spyIndex *= histories.SPY.get(date) / histories.SPY.get(commonDates[i - 1]);
  }
  performance.push({
    date,
    king: Number(((kingIndex / 100 - 1) * 100).toFixed(4)),
    spy: Number(((spyIndex / 100 - 1) * 100).toFixed(4))
  });
}

const latestDate = commonDates.at(-1);
const payload = {
  source: "Yahoo Finance chart API",
  generatedAt: new Date().toISOString(),
  asOf: latestDate,
  baseDate: firstDate,
  methodology: "Daily close-to-close weighted basket using the published portfolio weights, compounded daily; SPY price return proxy. This is a weighted index proxy, not actual account return or a fixed-share portfolio.",
  symbols: Object.fromEntries(symbols.map(s => {
    const baseClose = histories[s].get(firstDate);
    const close = histories[s].get(latestDate);
    return [s, {
      close,
      previousClose: histories[s].get(commonDates.at(-2)),
      baseClose,
      ytdReturn: Number(((close / baseClose - 1) * 100).toFixed(4))
    }];
  })),
  performance
};
await fs.mkdir("public/data", { recursive: true });
await fs.writeFile("public/data/market-history.json", JSON.stringify(payload, null, 2) + "\n");
console.log(`Saved ${performance.length} common daily observations through ${latestDate}`);
