import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
const TICKERS = ["CB", "PDD", "BRK.B", "TME", "SIRI", "LEN"] as const;
const REPO = process.env.GITHUB_REPOSITORY || "GeneralQC/king-holding";
const BRANCH = process.env.GITHUB_BRANCH || "main";
const DATA_PATH = "public/data/market-snapshot.json";

type InputHolding = {
  ticker: string;
  close: number;
  previousClose: number;
  quantity: number;
  averageCost: number;
};

function isFinitePositive(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

export async function GET() {
  const url = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${DATA_PATH}`;
  const response = await fetch(url, { cache: "no-store" });
  if (response.status === 404) return NextResponse.json({ status: "unavailable", holdings: [] });
  if (!response.ok) return NextResponse.json({ error: "Snapshot source unavailable" }, { status: 502 });
  return new NextResponse(await response.text(), {
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store, max-age=0" },
  });
}

export async function POST(request: NextRequest) {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!process.env.PORTFOLIO_UPDATE_TOKEN || token !== process.env.PORTFOLIO_UPDATE_TOKEN) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const githubToken = process.env.GITHUB_TOKEN;
  if (!githubToken) return NextResponse.json({ error: "Server storage is not configured" }, { status: 503 });

  let body: { marketDate?: string; source?: string; holdings?: InputHolding[] };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 }); }

  if (!body.marketDate || !/^\d{4}-\d{2}-\d{2}$/.test(body.marketDate)) {
    return NextResponse.json({ error: "marketDate must be YYYY-MM-DD" }, { status: 400 });
  }
  if (!Array.isArray(body.holdings) || body.holdings.length !== TICKERS.length) {
    return NextResponse.json({ error: "Exactly six holdings are required" }, { status: 400 });
  }
  const byTicker = new Map(body.holdings.map((item) => [item.ticker, item]));
  if (TICKERS.some((ticker) => !byTicker.has(ticker))) {
    return NextResponse.json({ error: "Required tickers: CB, PDD, BRK.B, TME, SIRI, LEN" }, { status: 400 });
  }

  const rows = TICKERS.map((ticker) => byTicker.get(ticker)!);
  for (const row of rows) {
    if (![row.close, row.previousClose, row.quantity, row.averageCost].every(isFinitePositive)) {
      return NextResponse.json({ error: `Invalid close, previous close, quantity or average cost for ${row.ticker}` }, { status: 400 });
    }
  }

  const marketValue = rows.reduce((sum, row) => sum + row.close * row.quantity, 0);
  const costBasis = rows.reduce((sum, row) => sum + row.averageCost * row.quantity, 0);
  const publicHoldings = rows.map((row) => ({
    ticker: row.ticker,
    close: Number(row.close.toFixed(4)),
    dailyChangePct: Number(((row.close / row.previousClose - 1) * 100).toFixed(4)),
    unrealizedReturnPct: Number(((row.close / row.averageCost - 1) * 100).toFixed(4)),
    weightPct: Number(((row.close * row.quantity / marketValue) * 100).toFixed(4)),
  }));
  const snapshot = {
    marketDate: body.marketDate,
    updatedAt: new Date().toISOString(),
    source: body.source || "Webull export",
    portfolioReturnPct: Number(((marketValue / costBasis - 1) * 100).toFixed(4)),
    equalWeightDailyReturnPct: Number((publicHoldings.reduce((sum, row) => sum + row.dailyChangePct, 0) / TICKERS.length).toFixed(4)),
    holdings: publicHoldings,
  };

  const apiBase = `https://api.github.com/repos/${REPO}/contents/${DATA_PATH}`;
  const headers = { Authorization: `Bearer ${githubToken}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  const current = await fetch(apiBase, { headers, cache: "no-store" });
  let sha: string | undefined;
  if (current.ok) sha = (await current.json()).sha;
  else if (current.status !== 404) return NextResponse.json({ error: "Could not read snapshot storage" }, { status: 502 });

  const content = Buffer.from(JSON.stringify(snapshot, null, 2) + "\n").toString("base64");
  const saved = await fetch(apiBase, {
    method: "PUT",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ message: `Update verified market close ${body.marketDate}`, content, branch: BRANCH, ...(sha ? { sha } : {}) }),
  });
  if (!saved.ok) return NextResponse.json({ error: "Could not save market snapshot" }, { status: 502 });

  const historyPath = "public/data/market-history.json";
  const historyUrl = `https://api.github.com/repos/${REPO}/contents/${historyPath}`;
  const historyResponse = await fetch(historyUrl, { headers, cache: "no-store" });
  let history: typeof snapshot[] = [];
  let historySha: string | undefined;
  if (historyResponse.ok) {
    const historyFile = await historyResponse.json();
    historySha = historyFile.sha;
    try { history = JSON.parse(Buffer.from(historyFile.content, "base64").toString("utf8")); } catch { history = []; }
  } else if (historyResponse.status !== 404) {
    return NextResponse.json({ error: "Current snapshot saved, but history could not be read" }, { status: 502 });
  }
  history = history.filter((item) => item.marketDate !== snapshot.marketDate);
  history.push(snapshot);
  history.sort((a, b) => a.marketDate.localeCompare(b.marketDate));
  const historyContent = Buffer.from(JSON.stringify(history, null, 2) + "\\n").toString("base64");
  const historySaved = await fetch(historyUrl, {
    method: "PUT",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ message: `Append verified market history ${body.marketDate}`, content: historyContent, branch: BRANCH, ...(historySha ? { sha: historySha } : {}) }),
  });
  if (!historySaved.ok) return NextResponse.json({ error: "Current snapshot saved, but history update failed" }, { status: 502 });
  return NextResponse.json({ ok: true, marketDate: snapshot.marketDate, holdings: snapshot.holdings.length, historyRows: history.length });
}
