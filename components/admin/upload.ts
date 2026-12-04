export type UploadedImage = { id: string; url: string; width: number | null; height: number | null; alt: string | null };

export const MAX_UPLOAD_MB = 5;
export const ACCEPT = "image/jpeg,image/png,image/webp,image/avif,image/gif";

/** Uploads through our own API route; the server re-checks everything. */
export async function uploadImage(file: File, alt = ""): Promise<UploadedImage> {
  if (!ACCEPT.split(",").includes(file.type)) throw new Error("Only JPG, PNG, WebP, AVIF or GIF images are allowed.");
  if (file.size > MAX_UPLOAD_MB * 1024 * 1024) throw new Error(`Images must be ${MAX_UPLOAD_MB} MB or smaller.`);
  const body = new FormData();
  body.set("file", file);
  body.set("alt", alt);
  const res = await fetch("/api/admin/upload", { method: "POST", body });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "Upload failed.");
  return json as UploadedImage;
}
