import { MediaLibrary } from "@/components/admin/MediaLibrary";
import { PageHeader } from "@/components/admin/ui";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/session";
import { uploadsConfigured } from "@/lib/cms/cloudinary";

export const metadata = { title: "Media" };

export default async function MediaPage() {
  await requireUser();
  const items = await db.media.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return (
    <>
      <PageHeader title="Media" sub="Images you've uploaded (stored on Cloudinary). JPG, PNG, WebP, AVIF or GIF, up to 5 MB." />
      {!uploadsConfigured() && (
        <p className="mb-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Uploads aren&apos;t set up yet. Add <code>CLOUDINARY_CLOUD_NAME</code>, <code>CLOUDINARY_API_KEY</code> and <code>CLOUDINARY_API_SECRET</code> to the
          environment, then restart the server. Until then you can use image links in posts.
        </p>
      )}
      <MediaLibrary
        configured={uploadsConfigured()}
        items={items.map((m) => ({ id: m.id, url: m.url, alt: m.alt, width: m.width, height: m.height, bytes: m.bytes, createdAt: m.createdAt.toISOString() }))}
      />
    </>
  );
}
