import "server-only";
import { createHash } from "node:crypto";

/* Minimal signed Cloudinary client (upload + delete) using their REST
   API, so no SDK is needed. Credentials come only from server env vars. */

function config() {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  const key = process.env.CLOUDINARY_API_KEY;
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (!cloud || !key || !secret) return null;
  return { cloud, key, secret, folder: process.env.CLOUDINARY_FOLDER || "smilenest/blog" };
}

export const uploadsConfigured = () => config() !== null;

function sign(params: Record<string, string>, secret: string) {
  const base = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return createHash("sha1").update(base + secret).digest("hex");
}

export type Uploaded = { url: string; publicId: string; width: number; height: number; bytes: number; format: string };

export async function uploadImage(file: Blob): Promise<Uploaded> {
  const c = config();
  if (!c) throw new Error("NOT_CONFIGURED");
  const params = { folder: c.folder, timestamp: String(Math.floor(Date.now() / 1000)) };
  const body = new FormData();
  body.set("file", file);
  body.set("api_key", c.key);
  body.set("signature", sign(params, c.secret));
  for (const [k, v] of Object.entries(params)) body.set(k, v);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${c.cloud}/image/upload`, { method: "POST", body });
  const json = (await res.json()) as Record<string, unknown>;
  if (!res.ok) throw new Error(`Cloudinary: ${(json.error as { message?: string })?.message ?? res.status}`);
  return {
    url: String(json.secure_url),
    publicId: String(json.public_id),
    width: Number(json.width),
    height: Number(json.height),
    bytes: Number(json.bytes),
    format: String(json.format),
  };
}

export async function deleteImage(publicId: string) {
  const c = config();
  if (!c) return;
  const params = { public_id: publicId, timestamp: String(Math.floor(Date.now() / 1000)) };
  const body = new URLSearchParams({ ...params, api_key: c.key, signature: sign(params, c.secret) });
  await fetch(`https://api.cloudinary.com/v1_1/${c.cloud}/image/destroy`, { method: "POST", body }).catch(() => {});
}
