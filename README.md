# ISTeshirni Group — Landing Page

A bilingual (Arabic / English) marketing landing page for **ISTeshirni Group**, a legal and administrative services company based in Fatih, Istanbul.

Built with Next.js 16 (App Router) and React 19. Arabic-first, fully right-to-left, and rendered as static HTML — so it can be hosted almost anywhere.

| Arabic (`/ar`) | English (`/en`) |
| --- | --- |
| ![Arabic version](docs/preview-ar.png) | ![English version](docs/preview-en.png) |

---

## Table of contents

1. [What you're getting](#1-what-youre-getting)
2. [Tech stack](#2-tech-stack)
3. [Run it locally](#3-run-it-locally)
4. [Project structure](#4-project-structure)
5. [Editing the content](#5-editing-the-content)
6. [Contact details and social links](#6-contact-details-and-social-links)
7. [**Connecting this to the company website**](#7-connecting-this-to-the-company-website) ← main section
8. [Pointing a domain at it](#8-pointing-a-domain-at-it)
9. [Pre-launch checklist](#9-pre-launch-checklist)
10. [Troubleshooting](#10-troubleshooting)

---

## 1. What you're getting

A **self-contained landing page**. It has no database, no backend, no API routes, no environment variables, and no third-party services to configure. Every page is pre-rendered to static HTML at build time.

Routes:

| URL | What it does |
| --- | --- |
| `/` | Redirects to `/ar` |
| `/ar` | Arabic version (RTL) — the default |
| `/en` | English version (RTL layout, Latin text) |

Because there is nothing dynamic, you have a lot of freedom in how you host it — see [section 7](#7-connecting-this-to-the-company-website).

---

## 2. Tech stack

| Package | Version | Used for |
| --- | --- | --- |
| `next` | 16.2.10 | Framework (App Router, Turbopack) |
| `react` / `react-dom` | 19.2.7 | UI |
| `framer-motion` | 12.42.2 | Scroll and entrance animations |
| `lucide-react` | 1.24.0 | Service and UI icons |
| `react-icons` | 5.7.0 | Instagram / Facebook icons |
| `typescript` | 6.0.3 | Types |

**No CSS framework.** All styling is hand-written in a single stylesheet: [`src/app/globals.css`](src/app/globals.css) (~1,480 lines). There is no Tailwind, no Sass, no CSS-in-JS.

**Fonts** are loaded through `next/font/google` in [`src/app/layout.tsx`](src/app/layout.tsx):
- **IBM Plex Sans Arabic** → Arabic text (`--font-arabic`)
- **Manrope** → Latin text (`--font-latin`)

These are downloaded and self-hosted **at build time**, so the build machine needs internet access. At runtime there are no calls to Google Fonts.

---

## 3. Run it locally

**Requirements:** Node.js 20+ and [pnpm](https://pnpm.io/installation) 10+ (the project pins `pnpm@10.28.1`).

```bash
git clone https://github.com/JamalMohafil/isteshirni-group-landing.git
cd isteshirni-group-landing

pnpm install
pnpm dev
```

Open <http://localhost:3000> — it will redirect to `/ar`.

Other commands:

```bash
pnpm build    # production build
pnpm start    # serve the production build (run pnpm build first)
pnpm lint     # ESLint
```

> If you prefer npm or yarn, delete `pnpm-lock.yaml` first and run `npm install`. Using pnpm keeps the exact dependency versions this site was tested with.

---

## 4. Project structure

```
.
├── src/
│   ├── app/
│   │   ├── layout.tsx        # <html lang="ar" dir="rtl">, fonts, site-wide metadata
│   │   ├── page.tsx          # "/" → redirects to "/ar"
│   │   ├── globals.css       # ALL styling lives here
│   │   └── [locale]/
│   │       └── page.tsx      # renders /ar and /en, builds per-locale SEO metadata
│   ├── components/
│   │   └── landing-page.tsx  # the entire page: header, hero, services, FAQ, footer
│   └── lib/
│       └── content.ts        # ALL text, in Arabic and English
├── public/images/            # hero, service photos, logo
├── docs/                     # README preview screenshots
├── next.config.ts
└── package.json
```

Only three files matter for most changes:

- **Text** → `src/lib/content.ts`
- **Layout / markup** → `src/components/landing-page.tsx`
- **Styling** → `src/app/globals.css`

---

## 5. Editing the content

**Almost all visible text lives in one file: [`src/lib/content.ts`](src/lib/content.ts).** You do not need to touch the components to change wording.

The file exports two objects with an identical shape — `ar` (Arabic) and `en` (English) — both typed as `LandingContent`. TypeScript will error if you add a field to one and forget the other, which is intentional: it keeps the two languages in sync.

```ts
const ar: LandingContent = {
  meta:     { title, description },              // browser tab + SEO
  brand:    "استشيرني غروب",
  nav:      { services, approach, about, faq, contact },
  actions:  { consult, explore, whatsapp, directions },  // button labels
  hero:     { eyebrow, title, body, proof, location, scroll },
  services: { eyebrow, title, body, groups[], items[] },
  process:  { eyebrow, title, body, steps[] },
  about:    { eyebrow, title, body, quote, statValue, statLabel, principles[] },
  focus:    { eyebrow, title, items[] },
  faq:      { eyebrow, title, body, items[] },
  contact:  { eyebrow, title, body, ...labels, address, office },
  footer:   { tagline, rights, photo },
};
```

### Adding or changing a service

Services are a flat list (`services.items`) plus tab groups (`services.groups`) that reference the list **by index**:

```ts
groups: [
  { title: "Residency & legal matters", body: "…", indexes: [0, 2, 3, 4, 5, 6] },
  //                                                ↑ positions in items[]
],
items: [
  { title: "Legal consultancy", description: "…", icon: "scale" },  // index 0
  { title: "Sworn translation & notary", description: "…", icon: "languages" }, // index 1
  …
],
```

> ⚠️ **Careful:** if you insert a service in the middle of `items`, every index after it shifts and the tab groups will show the wrong services. **Add new services at the end of `items`**, then add the new index to the right group — in *both* `ar` and `en`.

The `icon` string maps to a Lucide icon via `iconMap` in [`src/components/landing-page.tsx`](src/components/landing-page.tsx#L43). Available keys: `scale`, `languages`, `id`, `landmark`, `users`, `plane`, `heart`, `family`, `file`, `building`, `package`, `badge`, `calendar`, `graduation`, `handshake`, `map`. To use a new icon, import it from `lucide-react` and add it to `iconMap`. Unknown keys fall back to a generic file icon.

### Adding a language

1. Add the code to `locales` in `content.ts`: `export const locales = ["ar", "en", "tr"] as const;`
2. Create a `tr` object with the same shape and return it from `getContent()`.
3. If the language is left-to-right, note that `layout.tsx` currently hard-codes `dir="rtl"` on `<html>` — you'd need to set direction per locale.

### Images

Drop files into `public/images/` and reference them as `/images/filename.webp`. The three "most requested" photos are set in `focus.items[].image` in `content.ts`; the hero and consultation images are referenced directly in `landing-page.tsx`.

---

## 6. Contact details and social links

These are **hard-coded in [`src/components/landing-page.tsx`](src/components/landing-page.tsx)** rather than in `content.ts`, because they're identical in both languages. Update them here:

| What | Line | Current value |
| --- | --- | --- |
| WhatsApp link | [~40](src/components/landing-page.tsx#L40) | `https://api.whatsapp.com/message/VFS4XCQB44JXI1` |
| Google Maps link | [~41](src/components/landing-page.tsx#L41) | `https://maps.app.goo.gl/9KJsMvcP2sLcs3dL9` |
| Phone | [~377](src/components/landing-page.tsx#L377) | `+90 535 661 15 56` (in both `href="tel:"` and the visible text) |
| Email | [~378](src/components/landing-page.tsx#L378) | `info@isteshirnigroup.com` |
| Instagram | [~391](src/components/landing-page.tsx#L391) | `https://www.instagram.com/ISTESHIRNI_GROUP` |
| Facebook | [~392](src/components/landing-page.tsx#L392) | `https://www.facebook.com/people/Isteshirni_Group/100091921009443/` |

The **street address** is translated, so it lives in `content.ts` under `contact.address` (in both `ar` and `en`).

---

## 7. Connecting this to the company website

This is the part you're probably here for. Pick **one** of the four options below depending on how the existing website is hosted.

> **Quick guide:** Want it on a subdomain and don't want to manage servers? → **Option A**. Already have shared hosting / cPanel and want to upload files? → **Option B**. Need it to live on the main domain alongside the existing site? → **Option C**. Already running a Next.js site? → **Option D**.

---

### Option A — Deploy to Vercel and point a subdomain at it (recommended)

Best when you want the landing page at something like `www.isteshirnigroup.com` or `go.isteshirnigroup.com`, with zero server maintenance. Vercel is built by the Next.js team, and the free tier covers a site like this.

1. Sign in at [vercel.com](https://vercel.com) with the GitHub account that has access to this repo.
2. **Add New → Project → Import** this repository.
3. Vercel auto-detects Next.js. Leave every setting at its default:
   - Framework preset: `Next.js`
   - Build command: `pnpm build`
   - Output directory: *(leave empty)*
   - Install command: `pnpm install`
   - Environment variables: **none needed**
4. Click **Deploy**. You'll get a live URL like `isteshirni-group-landing.vercel.app` in about a minute.
5. Add the real domain: **Project → Settings → Domains → Add**, enter the domain or subdomain, and Vercel shows the exact DNS record to create. See [section 8](#8-pointing-a-domain-at-it).

From then on, **every push to `main` redeploys automatically**, and every pull request gets its own preview URL.

> The same flow works on **Netlify**, **Cloudflare Pages**, or **Render** — import the repo, build command `pnpm build`. On Netlify install the official Next.js plugin.

---

### Option B — Export static files and upload to existing hosting

Best when the company already pays for shared hosting (cPanel, Plesk, Hostinger, GoDaddy…) and you just want to drop files onto it via FTP. This produces **plain HTML/CSS/JS with no Node.js server required**.

**Two changes are required first — the export will be broken without both.** (Both were tested; see the notes.)

**Step 1 — update `next.config.ts`:**

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",              // emit static HTML into out/
  images: { unoptimized: true }, // REQUIRED — see note below
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
```

> **Why `images: { unoptimized: true }` is mandatory.** The site uses `next/image`. Without this flag the exported HTML points at `/_next/image?url=…&w=3840&q=75`, which is a *server* endpoint. Static hosting has no such endpoint, so **every image on the page returns 404**. With the flag, the HTML references `/images/istanbul-hero.jpg` directly and images work. (Trade-off: you lose automatic resizing, so the browser downloads the full-size files. The images in `public/images/` are already reasonably sized, but you can compress them further if you care about load time.)

**Step 2 — fix the `/` redirect.** `src/app/page.tsx` uses `redirect("/ar")`, which runs on a server. In export mode there's no server, so Next.js writes an **error page** to `out/index.html` — meaning your domain root would show a broken page while `/ar` and `/en` work fine.

Replace the contents of `src/app/page.tsx` with a redirect the browser can perform:

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false },
};

export default function Home() {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta httpEquiv="refresh" content="0; url=/ar" />
        <link rel="canonical" href="/ar" />
      </head>
      <body>
        <a href="/ar">استشيرني غروب — ISTeshirni Group</a>
      </body>
    </html>
  );
}
```

*Alternative:* leave `page.tsx` alone, delete `out/index.html` after the build, and have the web server redirect `/` → `/ar` (see the server snippets below). Use whichever fits your setup.

**Step 3 — build and upload:**

```bash
pnpm install
pnpm build
```

This creates an **`out/`** folder. Upload **the contents of `out/`** (not the folder itself) to your web root — usually `public_html/` or `www/`.

Your final layout will look like:

```
public_html/
├── index.html      → redirects to /ar
├── ar.html
├── en.html
├── 404.html
├── _next/          → JS, CSS, fonts  (upload this whole folder)
└── images/
```

**Hosting it in a subfolder** (e.g. `isteshirnigroup.com/landing`) — add `basePath` so asset URLs resolve:

```ts
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/landing",
  images: { unoptimized: true },
  // …
};
```

Then upload `out/` into `public_html/landing/`.

**Optional — clean URLs.** By default you get `/ar.html`. Most servers serve `/ar` too if you add a rewrite. For **Apache** (`.htaccess` in the web root):

```apache
RewriteEngine On
# / → /ar
RewriteRule ^$ /ar [R=302,L]
# /ar → ar.html
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME}\.html -f
RewriteRule ^(.*)$ $1.html [L]
```

For **nginx**:

```nginx
location = / { return 302 /ar; }
location / { try_files $uri $uri.html $uri/ =404; }
```

Alternatively set `trailingSlash: true` in `next.config.ts` to emit `ar/index.html` instead, which most servers resolve without any config.

> **Note:** with static export you must re-run `pnpm build` and re-upload `out/` every time the content changes. If that sounds tedious, use Option A instead.

---

### Option C — Keep the existing domain and reverse-proxy to this site

Best when the main website must stay where it is (WordPress, Laravel, custom PHP…) but you want the landing page served under the **same domain**, e.g. `isteshirnigroup.com/services`.

Deploy this project separately first (Option A gives you a URL like `isteshirni-group-landing.vercel.app`), then proxy to it from the existing server.

**Important:** set `basePath` to the path it will be served under, so internal links and assets resolve correctly:

```ts
const nextConfig: NextConfig = {
  basePath: "/services",
  poweredByHeader: false,
  reactStrictMode: true,
};
```

**nginx** on the existing site:

```nginx
location /services/ {
    proxy_pass         https://isteshirni-group-landing.vercel.app/services/;
    proxy_set_header   Host isteshirni-group-landing.vercel.app;
    proxy_set_header   X-Forwarded-For   $proxy_add_x_forwarded_for;
    proxy_set_header   X-Forwarded-Proto $scheme;
    proxy_ssl_server_name on;
}
```

**Apache** (needs `mod_proxy` + `mod_proxy_http` enabled):

```apache
SSLProxyEngine On
ProxyPreserveHost Off
ProxyPass        /services/ https://isteshirni-group-landing.vercel.app/services/
ProxyPassReverse /services/ https://isteshirni-group-landing.vercel.app/services/
```

If the existing site is itself on Vercel, skip the proxy config and use a rewrite in its `next.config.ts` / `vercel.json` instead.

---

### Option D — Merge into an existing Next.js app

Best when the company website is already Next.js with the App Router and you want one codebase.

1. Install the dependencies into the existing app:
   ```bash
   pnpm add framer-motion lucide-react react-icons
   ```
2. Copy over:
   - `src/components/landing-page.tsx`
   - `src/lib/content.ts`
   - `src/app/[locale]/page.tsx` → into the route you want, e.g. `src/app/(marketing)/[locale]/page.tsx`
   - `public/images/*`
3. **Merge the CSS carefully.** `globals.css` is ~1,480 lines of global, unscoped selectors and it *will* collide with existing styles. Either:
   - import it only inside the landing page's route segment layout, **or**
   - rename it to `landing.module.css` and convert it to a CSS Module, **or**
   - wrap every rule under a `.isteshirni-landing` parent class and add that class to the page wrapper.
4. Copy the font setup and the `--font-arabic` / `--font-latin` CSS variables from `layout.tsx`.
5. Make sure the landing route renders inside an RTL context (`dir="rtl"`), since the CSS assumes it.

> Check the `@/*` path alias exists in the target `tsconfig.json` (it maps to `./src/*` here), or rewrite the imports.

---

## 8. Pointing a domain at it

Once deployed, connect the domain at the DNS provider (GoDaddy, Namecheap, Cloudflare, Turkish registrars like Natro/İsimtescil…).

**For a subdomain** (e.g. `www.isteshirnigroup.com` or `go.isteshirnigroup.com`) — add a `CNAME`:

| Type | Name | Value |
| --- | --- | --- |
| CNAME | `www` | `cname.vercel-dns.com` |

**For the root/apex domain** (`isteshirnigroup.com`) — add an `A` record:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `76.76.21.21` |

Your host's dashboard shows the exact values to use — **always prefer the values it gives you** over the examples above, as they change over time.

Notes:
- DNS changes take anywhere from a few minutes to 48 hours to propagate.
- HTTPS certificates are issued automatically on Vercel/Netlify/Cloudflare Pages once DNS resolves. On your own server, use [Certbot](https://certbot.eff.org/) for a free Let's Encrypt certificate.
- If the domain is behind Cloudflare, set the record to **DNS only** (grey cloud) while the host issues the certificate, then turn the proxy back on if you want it.

---

## 9. Pre-launch checklist

Before pointing the real domain at this:

- [ ] **Update `metadataBase`** in [`src/app/layout.tsx`](src/app/layout.tsx#L19) — it's currently `https://isteshirnigroup.com`. This is the base for canonical URLs and Open Graph image URLs, so a wrong value produces broken social previews.
- [ ] Verify the phone, email, WhatsApp, Maps, Instagram and Facebook links ([section 6](#6-contact-details-and-social-links)) — confirm each one actually opens the right destination.
- [ ] Update the copyright year in `footer.rights` in `content.ts` (currently `© 2026`), in **both** `ar` and `en`.
- [ ] Replace `public/images/logo.png` with the final logo if it has changed. It's also used as the favicon (set in `layout.tsx`).
- [ ] Keep the photo credit in the footer, or swap `public/images/istanbul-hero.jpg` for a company-owned photo and remove the credit. The current hero image is from Pexels and the attribution is in `footer.photo`.
- [ ] Add analytics if the company wants it — Vercel Analytics, Google Analytics or Plausible. There is **no tracking of any kind** on the site right now.
- [ ] Test both `/ar` and `/en` on a real phone, especially the mobile menu and the FAQ accordion.
- [ ] Run `pnpm build` and confirm it finishes without errors.

---

## 10. Troubleshooting

**Images are all broken after a static export.**
You're missing `images: { unoptimized: true }` in `next.config.ts`. See [Option B, step 1](#option-b--export-static-files-and-upload-to-existing-hosting).

**The homepage `/` shows an error, but `/ar` and `/en` work.**
Static-export symptom — `redirect()` can't run without a server. See [Option B, step 2](#option-b--export-static-files-and-upload-to-existing-hosting).

**CSS and JS 404 after uploading to a subfolder.**
Set `basePath` to the subfolder and rebuild. Asset URLs are baked in at build time, so moving files after a build won't work.

**The build fails on fonts / times out fetching Google Fonts.**
`next/font/google` downloads the font files during the build, so the build machine needs internet access. On a locked-down CI runner, either allow `fonts.googleapis.com` and `fonts.gstatic.com`, or self-host the fonts with `next/font/local`.

**The layout looks mirrored or misaligned.**
The whole design is RTL-first: `<html dir="rtl">` is set in `layout.tsx` and the CSS uses logical properties (`margin-inline-start`, etc.). Don't set `dir` on individual elements — direction inherits from the root. If you embed this page in another site, make sure the RTL context is preserved.

**Animations feel excessive.**
`framer-motion` already honours the OS-level *reduce motion* setting via `useReducedMotion()`, so users who ask for less motion get static content automatically.

---

## License and ownership

This code and the ISTeshirni Group brand, copy, and logo are the property of ISTeshirni Group. The Istanbul hero photograph is by Eyüpcan Timur, [via Pexels](https://www.pexels.com/photo/istanbul-skyline-at-sunset-over-bosphorus-33831644/).
