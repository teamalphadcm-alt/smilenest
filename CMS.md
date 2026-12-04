# SmileNest blog CMS

The blog at `/blog` is managed from a private admin area at **`/admin`**.
Posts, categories, tags and uploaded-image records live in **PostgreSQL**
(through Prisma); images are stored on **Cloudinary**, never in this repository.

---

## 1. What's included

| Area | Details |
| --- | --- |
| **Sign in** | Email + password. Passwords are hashed with scrypt. Sessions are stored in the database (the browser only holds a random, `httpOnly` cookie), last 7 days and renew while you use the admin. Repeated wrong passwords are slowed down (5 tries per email / 20 per IP per 15 minutes). |
| **Protection** | Every admin page, server action and the upload API checks the session against the database. `proxy.ts` also redirects signed-out visitors to the login page. The admin is `noindex` and blocked in `robots.txt`. |
| **Dashboard** | Counts of published / draft / scheduled posts, categories, tags and media; recently edited posts; upcoming scheduled posts. |
| **Posts** | Table with search, status and category filters, sorting, pagination. Per post: edit, preview, view live, duplicate, publish now, unpublish, delete (with confirmation). |
| **Editor** | Headings, bold / italic / underline / strike, lists, quotes (shown as a tip box), links, images with captions, tables, text alignment, dividers, YouTube embeds, undo/redo. `Ctrl/⌘ + S` saves. Warns before leaving with unsaved changes. |
| **Statuses** | **Draft** (never public), **Published**, **Scheduled** (goes live by itself at the chosen time). |
| **SEO** | Per post: SEO title, meta description, keywords, canonical URL, social share image, noindex. Google preview in the editor. Pages output `BlogPosting` and `BreadcrumbList` structured data. The sitemap lists only live, indexable posts. |
| **Taxonomy** | Categories (one per post, used as blog filters) and tags (many per post, created as you type them). Both can be renamed or deleted. |
| **Media** | Upload JPG / PNG / WebP / AVIF / GIF up to 5 MB. The server checks the real file type, not just the name. |
| **Public blog** | Search, category and tag filters, and pagination (all in the URL, so result pages can be shared). Articles have breadcrumbs, share buttons, tags, related treatments, author box and related articles. |

### Security notes

* No credentials, keys or database details are in the code or sent to the browser. They are read from environment variables on the server only.
* Every input is validated on the server with Zod, whatever the browser sent.
* Article HTML is cleaned on the server before it is saved: scripts, event handlers, unsafe links, inline styles (except alignment) and iframes other than YouTube / Vimeo are removed.
* Server actions are protected against cross-site requests by Next.js.

---

## 2. Local setup

```bash
npm install                 # also generates the Prisma client
npm run db:dev              # starts a local Postgres (no install needed) and prints its URL
```

Copy `.env.example` to `.env.local` and set `DATABASE_URL` to the URL printed above
(it looks like `postgres://postgres:postgres@localhost:5xxxx/template1?sslmode=disable`).

```bash
npm run db:migrate          # creates the tables
npm run db:seed             # imports the original 6 articles (safe to re-run)
npm run admin:create        # asks for your email, name and password (typed hidden)
npm run dev
```

Then open <http://localhost:3000/admin> and sign in.

* The local database keeps running in the background. After a restart of your
  computer run `npm run db:dev` again (same name, same data).
* `npm run db:studio` opens a table browser for the database.
* To change your password, or reset a forgotten one, run `npm run admin:create`
  again with the same email; this also signs you out everywhere.

---

## 3. Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string. |
| `CLOUDINARY_CLOUD_NAME` | For uploads | From Cloudinary → Settings → API Keys. |
| `CLOUDINARY_API_KEY` | For uploads | 〃 |
| `CLOUDINARY_API_SECRET` | For uploads | 〃 Keep secret. |
| `CLOUDINARY_FOLDER` | No | Folder for uploads (default `smilenest/blog`). |
| `DATABASE_POOL_MAX` | No | Connections per server instance (default 10, or 1 for a local database). |

Without the Cloudinary variables the site works normally; the editor simply
says uploads aren't set up, and you can paste image links instead.

None of these may start with `NEXT_PUBLIC_`; that prefix would send them to the browser.

---

## 4. Changing the database structure

Edit `prisma/schema.prisma`, then:

```bash
npm run db:migrate -- --name describe-the-change   # creates + applies a migration locally
```

Commit the new folder in `prisma/migrations/`. Production applies it with
`npm run db:deploy` (see below). Never edit an existing migration after it has
been deployed.

---

## 5. Deploying

1. **Create a production database.** Any PostgreSQL works. Neon or Supabase
   have free plans. Copy the connection string (with `sslmode=require`). For
   serverless hosts use the provider's *pooled* connection string.
2. **Set the environment variables** from section 3 in your host's dashboard
   (for example Vercel → Project → Settings → Environment Variables).
3. **Apply migrations** once per deploy that includes new migrations:
   ```bash
   DATABASE_URL="<production url>" npm run db:deploy
   ```
   On Vercel you can make this automatic by setting the Build Command to
   `prisma migrate deploy && npm run build`.
4. **First deploy only:**
   ```bash
   DATABASE_URL="<production url>" npm run db:seed
   DATABASE_URL="<production url>" npm run admin:create
   ```
5. **Build & start:** `npm run build` then `npm run start` (Vercel does this for you).
   The build reads published posts, so the database must be reachable during the build.

### How publishing reaches the live site

* Saving, publishing, unpublishing or deleting a post refreshes the blog list,
  the article, the home page's blog section, related service pages and the
  sitemap straight away.
* Pages also re-check the database at most once a minute, which is how
  **scheduled posts go live on time** without a separate cron job.

---

## 6. Where things are

| Path | What |
| --- | --- |
| `prisma/schema.prisma` | Database tables |
| `prisma/seed.ts` | Imports the original articles from `lib/blog.ts` |
| `scripts/create-admin.ts` | Create an admin / reset a password |
| `proxy.ts` | Redirects signed-out visitors away from `/admin` |
| `lib/auth/` | Password hashing, sessions, login throttling |
| `lib/cms/` | Validation, HTML sanitising, Cloudinary, public blog queries |
| `app/admin/` | Admin pages and server actions |
| `app/api/admin/upload/route.ts` | Image upload endpoint |
| `components/admin/` | Admin UI, including the editor (`editor/RichEditor.tsx`) |
| `components/PostArticle.tsx` | Article layout (used by the live page and the preview) |
