/* DataForSEO API client (https://dataforseo.com) — a paid, terms-compliant
   source of Google search volumes and SERP rankings. No Google scraping.
     DATAFORSEO_LOGIN / DATAFORSEO_PASSWORD   API credentials (server/CLI only)
     DATAFORSEO_LOCATION                      default "Bengaluru,Karnataka,India" */
export const DFS_LOCATION = () => process.env.DATAFORSEO_LOCATION || "Bengaluru,Karnataka,India";

export async function dataforseo<T>(path: string, tasks: unknown[]): Promise<T[]> {
  const login = process.env.DATAFORSEO_LOGIN;
  const password = process.env.DATAFORSEO_PASSWORD;
  if (!login || !password) throw new Error("Set DATAFORSEO_LOGIN and DATAFORSEO_PASSWORD (see SEO.md).");
  const res = await fetch(`https://api.dataforseo.com/v3/${path}`, {
    method: "POST",
    headers: { Authorization: `Basic ${Buffer.from(`${login}:${password}`).toString("base64")}`, "Content-Type": "application/json" },
    body: JSON.stringify(tasks),
  });
  const body = (await res.json()) as { status_code: number; status_message: string; tasks?: { status_code: number; status_message: string; result?: T[] }[] };
  if (!res.ok || body.status_code !== 20000) throw new Error(`DataForSEO ${path}: ${body.status_code} ${body.status_message}`);
  return (body.tasks ?? []).flatMap((t) => {
    if (t.status_code !== 20000) throw new Error(`DataForSEO task: ${t.status_code} ${t.status_message}`);
    return t.result ?? [];
  });
}
