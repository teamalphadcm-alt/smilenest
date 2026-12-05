/* Google service-account auth for the Search Console scripts.
   Credentials come only from the environment (never NEXT_PUBLIC_):
     GSC_SERVICE_ACCOUNT_FILE  path to the service-account JSON key, or
     GSC_SERVICE_ACCOUNT_JSON  the JSON itself
     GSC_SITE_URL              "sc-domain:smilenestclinic.com" or "https://www.smilenestclinic.com/" */
import { createSign } from "node:crypto";
import { readFileSync } from "node:fs";

type Key = { client_email: string; private_key: string };

export function gscSite() {
  const site = process.env.GSC_SITE_URL;
  if (!site) throw new Error('Set GSC_SITE_URL, e.g. "sc-domain:smilenestclinic.com". See SEO.md.');
  return site;
}

function loadKey(): Key {
  const raw =
    process.env.GSC_SERVICE_ACCOUNT_JSON ||
    (process.env.GSC_SERVICE_ACCOUNT_FILE && readFileSync(process.env.GSC_SERVICE_ACCOUNT_FILE, "utf8"));
  if (!raw) throw new Error("Set GSC_SERVICE_ACCOUNT_FILE (or GSC_SERVICE_ACCOUNT_JSON). See SEO.md.");
  const key = JSON.parse(raw) as Key;
  if (!key.client_email || !key.private_key) throw new Error("The service-account JSON is missing client_email / private_key.");
  return key;
}

const b64url = (v: string | Buffer) => Buffer.from(v).toString("base64url");
let cached: { token: string; exp: number } | null = null;

export async function googleToken(scope = "https://www.googleapis.com/auth/webmasters") {
  if (cached && cached.exp > Date.now() + 60_000) return cached.token;
  const key = loadKey();
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(JSON.stringify({ iss: key.client_email, scope, aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 }));
  const signature = createSign("RSA-SHA256").update(`${header}.${claims}`).sign(key.private_key);
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${header}.${claims}.${b64url(signature)}` }),
  });
  if (!res.ok) throw new Error(`Google sign-in failed (${res.status}): ${await res.text()}`);
  const data = (await res.json()) as { access_token: string; expires_in: number };
  cached = { token: data.access_token, exp: Date.now() + data.expires_in * 1000 };
  return cached.token;
}

export async function google<T>(url: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { Authorization: `Bearer ${await googleToken()}`, "Content-Type": "application/json", ...(init.headers ?? {}) },
  });
  const body = await res.text();
  if (!res.ok) throw new Error(`${init.method ?? "GET"} ${url} failed (${res.status}): ${body.slice(0, 500)}`);
  return (body ? JSON.parse(body) : {}) as T;
}

export const gscBase = () => `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(gscSite())}`;
