import "server-only";
import { randomBytes } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

/* Uploaded images are saved on this server's disk — no third-party
   service or API key. Default folder: data/uploads (next to the SQLite
   database, so backing up `data/` backs up everything).
   They are served by app/media/[file]/route.ts at /media/<name>. */

export const uploadDir = () => process.env.UPLOAD_DIR || path.join(process.cwd(), "data", "uploads");

const EXT: Record<string, string> = { jpeg: "jpg", png: "png", webp: "webp", gif: "gif", avif: "avif" };
export const CONTENT_TYPE: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
};

/** Only names we generated ourselves — blocks path tricks like "../". */
export const SAFE_NAME = /^[a-z0-9]+-[a-f0-9]{16}\.(jpg|png|webp|gif|avif)$/;

export type Stored = { url: string; publicId: string; width: number | null; height: number | null; bytes: number; format: string };

export async function saveImage(bytes: Uint8Array, kind: string): Promise<Stored> {
  const ext = EXT[kind];
  if (!ext) throw new Error("UNSUPPORTED");
  const d = new Date();
  const name = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}-${randomBytes(8).toString("hex")}.${ext}`;
  await mkdir(uploadDir(), { recursive: true });
  await writeFile(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ uploadDir(), name), bytes, { flag: "wx" });
  const size = imageSize(bytes, kind);
  return { url: `/media/${name}`, publicId: name, width: size?.w ?? null, height: size?.h ?? null, bytes: bytes.length, format: ext };
}

export async function readImage(name: string) {
  if (!SAFE_NAME.test(name)) return null;
  try {
    return await readFile(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ uploadDir(), name));
  } catch {
    return null;
  }
}

export async function deleteImage(name: string) {
  if (!SAFE_NAME.test(name)) return;
  await unlink(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ uploadDir(), name)).catch(() => {});
}

/** Read pixel dimensions from the file header (no image library needed). */
function imageSize(b: Uint8Array, kind: string): { w: number; h: number } | null {
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
  try {
    if (kind === "png") return { w: v.getUint32(16), h: v.getUint32(20) };
    if (kind === "gif") return { w: v.getUint16(6, true), h: v.getUint16(8, true) };
    if (kind === "jpeg") {
      let i = 2;
      while (i < b.length) {
        if (b[i] !== 0xff) return null;
        const marker = b[i + 1];
        const len = v.getUint16(i + 2);
        // SOF0–SOF15, except DHT (C4), JPG (C8) and DAC (CC)
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
          return { h: v.getUint16(i + 5), w: v.getUint16(i + 7) };
        }
        i += 2 + len;
      }
      return null;
    }
    if (kind === "webp") {
      const chunk = String.fromCharCode(b[12], b[13], b[14], b[15]);
      if (chunk === "VP8 ") return { w: v.getUint16(26, true) & 0x3fff, h: v.getUint16(28, true) & 0x3fff };
      if (chunk === "VP8L") {
        const bits = v.getUint32(21, true);
        return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 };
      }
      if (chunk === "VP8X") {
        const w = 1 + (b[24] | (b[25] << 8) | (b[26] << 16));
        const h = 1 + (b[27] | (b[28] << 8) | (b[29] << 16));
        return { w, h };
      }
    }
  } catch {
    /* malformed header — dimensions are optional */
  }
  return null;
}
