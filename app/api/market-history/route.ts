export const dynamic = "force-dynamic";

export async function GET() {
  const repo = process.env.GITHUB_REPOSITORY || "GeneralQC/king-holding";
  const branch = process.env.GITHUB_BRANCH || "main";
  const url = `https://raw.githubusercontent.com/${repo}/${branch}/public/data/market-history.json`;
  const response = await fetch(url, { cache: "no-store" });
  if (response.status === 404) return Response.json([]);
  if (!response.ok) return Response.json({ error: "History unavailable" }, { status: 502 });
  return new Response(await response.text(), {
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store, max-age=0" },
  });
}
