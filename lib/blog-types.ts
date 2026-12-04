/* Shape of a blog post as the public UI needs it for cards and lists.
   Kept separate from any data source so cards work with static posts
   and with posts loaded from the CMS database alike. */

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug?: string;
  image: string | null;
  imageAlt?: string | null;
  /** ISO date string (publication date). */
  date: string;
  readMins: number;
  author: string;
  authorImage?: string | null;
  tags?: string[];
};

export const formatDate = (iso: string) =>
  new Date(iso.length === 10 ? `${iso}T00:00:00` : iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
