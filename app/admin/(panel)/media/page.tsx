import { MediaLibrary } from "@/components/admin/MediaLibrary";
import { PageHeader } from "@/components/admin/ui";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/session";

export const metadata = { title: "Media" };

export default async function MediaPage() {
  await requireUser();
  const items = await db.media.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return (
    <>
      <PageHeader title="Media" sub="Images you've uploaded (saved on this server). JPG, PNG, WebP, AVIF or GIF, up to 5 MB." />
      <MediaLibrary
        configured
        items={items.map((m) => ({ id: m.id, url: m.url, alt: m.alt, width: m.width, height: m.height, bytes: m.bytes, createdAt: m.createdAt.toISOString() }))}
      />
    </>
  );
}
