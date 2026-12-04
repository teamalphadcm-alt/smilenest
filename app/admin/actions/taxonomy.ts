"use server";

import { revalidatePath } from "next/cache";
import { Prisma } from "@/lib/generated/prisma/client";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth/session";
import { deleteImage } from "@/lib/cms/cloudinary";
import { revalidateBlog } from "@/lib/cms/revalidate";
import { taxonomyInput } from "@/lib/cms/schemas";
import { slugify } from "@/lib/cms/slug";

export type TaxState = { ok?: boolean; error?: string } | undefined;
type Kind = "category" | "tag";

export async function saveTaxonomy(kind: Kind, id: string | null, _: TaxState, form: FormData): Promise<TaxState> {
  await requireUser();
  if (kind !== "category" && kind !== "tag") return { error: "Invalid request" };
  const parsed = taxonomyInput.safeParse({
    name: form.get("name"),
    slug: form.get("slug") || undefined,
    description: kind === "category" ? form.get("description") || undefined : undefined,
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  const { name, description } = parsed.data;
  const slug = parsed.data.slug || slugify(name);
  if (!slug) return { error: "Name must include letters or numbers" };

  try {
    if (kind === "category") {
      const data = { name, slug, description: description || null };
      if (id) await db.category.update({ where: { id }, data });
      else await db.category.create({ data });
    } else {
      if (id) await db.tag.update({ where: { id }, data: { name, slug } });
      else await db.tag.create({ data: { name, slug } });
    }
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") return { error: "That name or URL is already in use" };
    throw e;
  }
  revalidatePath(kind === "category" ? "/admin/categories" : "/admin/tags");
  revalidateBlog();
  return { ok: true };
}

export async function deleteTaxonomy(kind: Kind, id: string) {
  await requireUser();
  // Posts keep existing: a deleted category is simply removed from them.
  if (kind === "category") await db.category.delete({ where: { id } }).catch(() => null);
  else if (kind === "tag") await db.tag.delete({ where: { id } }).catch(() => null);
  revalidatePath(kind === "category" ? "/admin/categories" : "/admin/tags");
  revalidateBlog();
}

export async function deleteMedia(id: string) {
  await requireUser();
  const m = await db.media.delete({ where: { id } }).catch(() => null);
  if (m) await deleteImage(m.publicId);
  revalidatePath("/admin/media");
}
