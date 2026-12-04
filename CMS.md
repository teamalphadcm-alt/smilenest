# SmileNest blog CMS

The blog at `/blog` is managed from a private admin area at **`/admin`**.
Everything is stored on your own server: no API keys, no outside services.

* **Database:** a single **SQLite** file, `data/smilenest.db` (through Prisma).
* **Uploaded images:** `data/uploads/`, served at `/media/<file>`.

Back up the `data/` folder and you've backed up the whole CMS. It is
git-ignored, so it never ends up in the repository.

---

## 1. What's included

| Area | Details |
| --- | --- |
| **Sign in** | One admin account: **sathyabhushan.developer@gmail.com** (set in `lib/auth/admin.ts`, server-only). There's no setup command. On the **first** visit to `/admin/login` you type that email and choose a password; after that it's a normal sign-in. Passwords are hashed with scrypt. Sessions are stored in the database (the browser only holds a random, `httpOnly` cookie), last 7 days and renew while you use the admin. Repeated wrong passwords are slowed down (5 tries per email / 20 per IP per 15 minutes). |
| **Protection** | Every admin page, server action and the upload API checks the session against the database. `proxy.ts` also redirects signed-out visitors to the login page. The admin is `noindex` and blocked in `robots.txt`. |
| **Dashboard** | Counts of published / draft / scheduled posts, categories, tags and media; recently edited posts; upcoming scheduled posts. |
| **Posts** | Table with search, status and category filters, sorting, pagination. Per post: edit, preview, view live, duplicate, publish now, unpublish, delete (with confirmation). |
| **Editor** | Headings, bold / italic / underline / strike, lists, quotes (shown as a tip box), links, images with captions, tables, text alignment, dividers, YouTube embeds, undo/redo. `Ctrl/⌘ + S` saves. Warns before leaving with unsaved changes. |
| **Statuses** | **Draft** (never public), **Published**, **Scheduled** (goes live by itself at the chosen time). |
| **SEO** | Per post: SEO title, meta description, keywords, canonical URL, social share image, noindex. Google preview in the editor. Pages output `BlogPosting` and `BreadcrumbList` structured data. The sitemap lists only live, indexable posts. |
| **Taxonomy** | Categories (one per post, used as blog filters) and tags (many per post, created as you type them). Both can be renamed or deleted. |
| **Media** | Upload JPG / PNG / WebP / AVIF / GIF up to 5 MB, saved in `data/uploads/`. The server checks the real file type, not just the name, and gives files random names. |
| **Public blog** | Search, category and tag filters, and pagination (all in the URL, so result pages can be shared). Articles have breadcrumbs, share buttons, tags, related treatments, author box and related articles. |

### Security notes

* There are no API keys. The admin email and the password hash exist only on the server; nothing about sign-in is sent to the browser beyond the session cookie.
* The first-sign-in password form only works while no admin account exists, and only for the admin email. **Sign in once straight after you first deploy**, so nobody else can set it first.
* Every input is validated on the server with Zod, whatever the browser sent.
* Article HTML is cleaned on the server before it is saved: scripts, event handlers, unsafe links, inline styles (except alignment) and iframes other than YouTube / Vimeo are removed.
* Uploaded images are served only by their generated names, so other files on the server can't be reached through `/media`.
* Server actions are protected against cross-site requests by Next.js.

---

## 2. Local setup

```bash
npm install
npm run db:seed      # first time only: imports the original 6 articles (safe to re-run)
npm run dev
```

`npm run dev` creates or updates the database file by itself. Open
<http://localhost:3000/admin/login>:

* **First time:** enter `sathyabhushan.developer@gmail.com`, choose a password
  (at least 10 characters) and type it again. You're signed in.
* **After that:** sign in with the same email and password.

Other commands:

* `npm run db:studio` opens a table browser for the database.
* **Forgot your password?** Run `npm run admin:reset`, then open
  `/admin/login` and choose a new one. Posts and images are kept.

---

## 3. Optional settings

Nothing is required. To change a default, add it to `.env.local` (see `.env.example`):

| Name | Default | Purpose |
| --- | --- | --- |
| `ADMIN_EMAIL` | `sathyabhushan.developer@gmail.com` | The admin sign-in email |
| `DATABASE_URL` | `file:<project>/data/smilenest.db` | Where the SQLite file lives |
| `UPLOAD_DIR` | `<project>/data/uploads` | Where uploaded images are saved |

---

## 4. Changing the database structure

Edit `prisma/schema.prisma`, then:

```bash
npm run db:migrate -- --name describe-the-change   # creates + applies a migration locally
```

Commit the new folder in `prisma/migrations/`. Production applies it
automatically during `npm run build`. Never edit an existing migration after it
has been deployed.

---

## 5. Deploying

SQLite and uploaded images are files on disk, so host the site somewhere with a
**persistent disk**: a VPS (Hostinger, DigitalOcean, Lightsail and so on), or Render or
Railway with a disk or volume attached. Serverless hosts such as Vercel or Netlify
wipe files between requests, so they **won't** keep posts or uploads.

On the server:

```bash
npm install
npm run db:seed        # first deploy only
npm run build          # also applies any database changes
npm run start          # serves on port 3000 (put Nginx/Caddy in front for HTTPS)
```

Then open `/admin/login` straight away and set your password.

**Backups:** copy the `data/` folder regularly. To move to a new server, copy
`data/` across before starting the site.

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
| `data/` | SQLite database + uploaded images (back this up) |
| `prisma/schema.prisma` | Database tables |
| `prisma/seed.ts` | Imports the original articles from `lib/blog.ts` |
| `lib/auth/admin.ts` | The admin email |
| `scripts/reset-admin.ts` | Clear a forgotten admin password |
| `proxy.ts` | Redirects signed-out visitors away from `/admin` |
| `lib/auth/` | Password hashing, sessions, login throttling |
| `lib/cms/` | Validation, HTML sanitising, image storage, public blog queries |
| `app/admin/` | Admin pages and server actions |
| `app/api/admin/upload/route.ts` | Image upload endpoint |
| `app/media/[file]/route.ts` | Serves uploaded images |
| `components/admin/` | Admin UI, including the editor (`editor/RichEditor.tsx`) |
| `components/PostArticle.tsx` | Article layout (used by the live page and the preview) |
