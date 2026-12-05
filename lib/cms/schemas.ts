import { z } from "zod";
import { AUTHORS, SERVICES, TEAM, getAuthor } from "@/lib/data";
import { SLUG_RE } from "@/lib/cms/slug";

/* Server-side validation for everything the admin can submit.
   The forms validate too, but these are the rules that count. */

const optionalText = (max: number) =>
  z.string().trim().max(max).optional().transform((v) => (v ? v : undefined));

const imageRef = z
  .string()
  .trim()
  .max(500)
  .refine((v) => v === "" || v.startsWith("/") || /^https:\/\//.test(v), "Use an uploaded image or an https:// link")
  .optional()
  .transform((v) => (v ? v : undefined));

export const POST_STATUSES = ["DRAFT", "PUBLISHED", "SCHEDULED"] as const;

export const postInput = z
  .object({
    title: z.string().trim().min(3, "Add a title").max(200),
    slug: z.string().trim().max(90).regex(SLUG_RE, "Use lowercase letters, numbers and hyphens"),
    excerpt: z.string().trim().min(10, "Add a short summary (at least 10 characters)").max(400),
    content: z.string().max(400_000, "The article is too long"),
    coverImage: imageRef,
    coverAlt: optionalText(200),
    status: z.enum(POST_STATUSES),
    publishAt: z
      .string()
      .optional()
      .transform((v, ctx) => {
        if (!v) return undefined;
        const d = new Date(v);
        if (Number.isNaN(d.getTime())) {
          ctx.addIssue({ code: "custom", message: "Invalid date" });
          return z.NEVER;
        }
        return d;
      }),
    authorName: z.string().refine((v) => AUTHORS.some((a) => a.name === v), "Choose an author"),
    // Only a SmileNest dentist can be the medical reviewer.
    reviewerName: z
      .string()
      .optional()
      .transform((v) => (v ? v : undefined))
      .refine((v) => v === undefined || TEAM.some((d) => d.name === v), "Choose a SmileNest dentist"),
    categoryId: optionalText(40),
    tags: z.array(z.string().trim().min(1).max(40)).max(15, "Up to 15 tags"),
    relatedServices: z.array(z.string()).max(6).refine(
      (list) => list.every((s) => SERVICES.some((x) => x.slug === s)),
      "Unknown service",
    ),
    featured: z.boolean(),
    seoTitle: optionalText(70),
    seoDescription: optionalText(170),
    seoKeywords: z.array(z.string().trim().min(1).max(60)).max(15),
    canonicalUrl: z
      .string()
      .trim()
      .max(300)
      .refine((v) => v === "" || /^https:\/\//.test(v), "Must start with https://")
      .optional()
      .transform((v) => (v ? v : undefined)),
    ogImage: imageRef,
    noindex: z.boolean(),
  })
  .superRefine((p, ctx) => {
    if (p.status === "SCHEDULED") {
      if (!p.publishAt) ctx.addIssue({ code: "custom", path: ["publishAt"], message: "Pick when it should go live" });
      else if (p.publishAt.getTime() <= Date.now())
        ctx.addIssue({ code: "custom", path: ["publishAt"], message: "Scheduled time must be in the future" });
    }
    if (p.status !== "DRAFT" && !getAuthor(p.authorName)?.isDentist && !p.reviewerName)
      ctx.addIssue({
        code: "custom",
        path: ["reviewerName"],
        message: "This author isn't a dentist — a SmileNest dentist must review the article before it can be published",
      });
    if (p.status !== "DRAFT" && p.content.replace(/<[^>]*>/g, "").trim().length < 20)
      ctx.addIssue({ code: "custom", path: ["content"], message: "Write the article before publishing" });
  });

export type PostInput = z.infer<typeof postInput>;

export const taxonomyInput = z.object({
  name: z.string().trim().min(2, "At least 2 characters").max(60),
  slug: z.string().trim().max(60).regex(SLUG_RE, "Use lowercase letters, numbers and hyphens").optional().or(z.literal("")),
  description: z.string().trim().max(300).optional(),
});

export const setupInput = z
  .object({
    email: z.email("Enter a valid email").trim().toLowerCase().max(200),
    password: z.string().min(10, "Use at least 10 characters").max(200),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, { message: "The two passwords don't match", path: ["confirm"] });

export const loginInput = z.object({
  email: z.email("Enter a valid email").trim().toLowerCase().max(200),
  password: z.string().min(1, "Enter your password").max(200),
});
