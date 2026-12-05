import { PostEditor } from "@/components/admin/PostEditor";
import { PageHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth/session";
import { editorOptions } from "@/lib/cms/editor-data";
import { TEAM } from "@/lib/data";

export const metadata = { title: "New post" };

export default async function NewPostPage() {
  await requireUser();
  const opts = await editorOptions();
  return (
    <>
      <PageHeader title="New post" />
      <PostEditor
        {...opts}
        initial={{
          id: null,
          title: "",
          slug: "",
          excerpt: "",
          content: "",
          coverImage: "",
          coverAlt: "",
          status: "DRAFT",
          publishAt: null,
          authorName: TEAM[0].name,
          reviewerName: "",
          reviewedAt: null,
          categoryId: "",
          tags: [],
          relatedServices: [],
          featured: false,
          seoTitle: "",
          seoDescription: "",
          seoKeywords: [],
          canonicalUrl: "",
          ogImage: "",
          noindex: false,
        }}
      />
    </>
  );
}
