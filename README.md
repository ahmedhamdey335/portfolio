# Ahmed Hamdey — Digital Growth & E-Commerce Partner Portfolio

A bilingual (**English & Arabic with full RTL**), conversion-focused consultancy portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

Designed for non-technical local (Egypt) and regional (MENA) business owners — leading with real commercial outcomes, authentic case studies (**Giftopia** and **Multi-Role E-Commerce Platform**), and a guided **Free Business Audit** inquiry flow for WhatsApp and Email.

---

## Quick Personalization

Edit a single file — [`src/config/site-config.ts`](./src/config/site-config.ts) — to update your personal details anytime:

- `contact.whatsappNumber`: Add your international WhatsApp number in digits only (e.g. `"2010XXXXXXXX"`) to activate 1-click **Send via WhatsApp** buttons across the site.
- `contact.linkedinUrl`: Add your LinkedIn profile URL to automatically display your LinkedIn card in the Contact section.
- `contact.email`: Pre-configured as `hamdey046@gmail.com`.
- `avatarPath`: Optional headshot image under `/public` (leave `null` for the Editorial Studio Identity monogram).

---

## Run Locally (Docker — No Host Node.js Required)

```bash
docker compose up
```

Then open `http://localhost:3000`.

### Run Checks & Production Build via Docker

```bash
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD:/app" -w /app node:22-bookworm-slim \
  sh -c "npm run lint && npm run typecheck && npm test && npm run build"
```

---

## Run Locally (With Host Node.js 22+)

```bash
npm install
npm run dev
```

---

## Deploy (1-Click)

- **Vercel** *(recommended — matches Giftopia)*: Import this repository in Vercel; Next.js is detected automatically with zero extra config.
- **Cloudflare Pages**: Connect the repository using the Next.js framework preset.
