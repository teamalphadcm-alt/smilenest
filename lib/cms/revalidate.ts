import "server-only";
import { revalidatePath } from "next/cache";

/* Refresh every public page that can show blog content. */
export function revalidateBlog(...slugs: (string | null | undefined)[]) {
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/services/[slug]", "page");
  revalidatePath("/site-map");
  revalidatePath("/llms.txt");
  revalidatePath("/sitemap.xml");
  for (const name of ["pages", "blog", "images", "categories"]) revalidatePath(`/sitemap-${name}.xml`);
  for (const s of slugs) if (s) revalidatePath(`/blog/${s}`);
}
