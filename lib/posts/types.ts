/* A blog post kept in code. Add a post by adding an object to one of the
   lists in lib/posts/ (newest dates show first) and pushing: there is no
   database, so what is in these files is exactly what the site shows.

   - date: publication date, "YYYY-MM-DD" (a post dated in the future
     stays hidden until that day).
   - updated: optional "YYYY-MM-DD" when you materially change a post.
   - authorName must match an entry in lib/data.ts AUTHORS. A health article
     written by a non-dentist needs reviewerName, a dentist from TEAM.
   - status "draft" keeps a post off the site.
   - content is HTML: p, h2, h3, ul/ol/li, strong, em, a, blockquote,
     table, figure/img, hr. Keep images in public/images/blog/. */

export type FilePost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  updated?: string;
  status?: "draft";
  authorName: string;
  reviewerName?: string;
  category: { name: string; slug: string };
  tags: string[];
  relatedServices: string[];
  coverImage: string;
  coverAlt: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  featured?: boolean;
  noindex?: boolean;
  content: string;
};
