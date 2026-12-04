import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth/session";
import { uploadImage, uploadsConfigured } from "@/lib/cms/cloudinary";

/* POST multipart/form-data { file, alt? } → { id, url, width, height }
   Signed-in users only. Files go to Cloudinary — never into the repo. */

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

/** Identify the real file type from its first bytes (don't trust the name or MIME header). */
function sniff(b: Uint8Array): string | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpeg";
  if (b[0] === 0x89 && ascii(1, 4) === "PNG") return "png";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "webp";
  if (ascii(0, 4) === "GIF8") return "gif";
  if (ascii(4, 8) === "ftyp" && ["avif", "avis"].includes(ascii(8, 12))) return "avif";
  return null;
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  if (!uploadsConfigured()) {
    return NextResponse.json(
      { error: "Image uploads aren't set up yet. Add your Cloudinary keys to the environment, or paste an image link instead." },
      { status: 503 },
    );
  }

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BYTES + 64 * 1024) return NextResponse.json({ error: "Images must be 5 MB or smaller." }, { status: 413 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid upload." }, { status: 400 });
  }
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file received." }, { status: 400 });
  if (file.size === 0 || file.size > MAX_BYTES) return NextResponse.json({ error: "Images must be 5 MB or smaller." }, { status: 413 });

  const bytes = new Uint8Array(await file.arrayBuffer());
  const kind = sniff(bytes);
  if (!kind) return NextResponse.json({ error: "Only JPG, PNG, WebP, AVIF or GIF images are allowed." }, { status: 415 });

  const alt = String(form.get("alt") ?? "").trim().slice(0, 200) || null;
  try {
    const up = await uploadImage(new Blob([bytes], { type: `image/${kind}` }));
    const media = await db.media.create({
      data: { url: up.url, publicId: up.publicId, width: up.width, height: up.height, bytes: up.bytes, format: up.format, alt, uploadedById: user.id },
    });
    return NextResponse.json({ id: media.id, url: media.url, width: media.width, height: media.height, alt: media.alt });
  } catch (e) {
    console.error("upload failed", e);
    return NextResponse.json({ error: "Upload failed. Please try again." }, { status: 502 });
  }
}
