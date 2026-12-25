# The Greatest Gift — A Christmas Story（最珍貴的禮物｜聖誕福音互動繪本）

A mobile-first, interactive illustrated Christmas Gospel website and shareable animated greeting card suite designed for sharing with family and friends on **WhatsApp** and **WeChat**.

- **Primary Language**: Warm, natural Hong Kong Traditional Chinese（繁體中文）
- **Optional Language**: Full English toggle in the top navigation bar
- **Stack**: React 18 · TypeScript · Tailwind CSS · Vite · Lucide Icons · Web Audio API · QRCode

---

## Included Assets

| File | Description |
|---|---|
| `public/images/ch1-bethlehem.{webp,jpg}` | Opening Hero & Chapter 1 — Bethlehem Starry Night |
| `public/images/ch2-manger.{webp,jpg}` | Chapter 2 — The Birth of Jesus in the Manger |
| `public/images/ch3-angels.{webp,jpg}` | Chapter 3 — The Angels' Good News to the Shepherds |
| `public/images/ch4-shepherds.{webp,jpg}` | Chapter 4 (Event 1) — Shepherds Visiting the Manger |
| `public/images/ch4-wisemen.{webp,jpg}` | Chapter 4 (Event 2) — Wise Men Following the Star |
| `public/images/ch5-hope.{webp,jpg}` | Chapter 5 — Why Jesus Came (Light of Hope) |
| `public/images/ch6-gift.{webp,jpg}` | Chapter 6 — A Gift for You |
| `public/images/og-preview.jpg` | Social Sharing Preview Image (1200×630) |
| `public/media/christmas-greeting-card.gif` | Animated Christmas Greeting Card (GIF, 9s loop) |
| `public/media/christmas-greeting-card.mp4` | Animated Christmas Greeting Card (MP4 H.264, 9s loop) |
| `public/media/christmas-greeting-card.webp` | Animated Christmas Greeting Card (Animated WebP, 9s loop) |
| `public/media/website-qr.png` | Standalone High-Resolution QR Code PNG |

---

## Local Development & Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check & build production bundle to dist/
npm run preview  # Preview production build locally
```

---

## Updating Your Website URL (Before or After Deployment)

Once you have your live HTTPS domain (for example, `https://christmas-gift.vercel.app`), update the URL in **two files**:

1. **`src/config/siteConfig.ts`**:
   ```ts
   export const DEFAULT_SITE_URL = 'https://your-live-domain.com';
   ```
   *(Note: Once deployed on a live domain, the sharing box and in-page QR code also auto-detect `window.location.origin` automatically!)*

2. **`index.html`** (for WhatsApp / WeChat / Facebook Open Graph link previews — crawlers require absolute HTTPS URLs):
   Update these three meta tags:
   ```html
   <meta property="og:url" content="https://your-live-domain.com/" />
   <meta property="og:image" content="https://your-live-domain.com/images/og-preview.jpg" />
   <meta name="twitter:image" content="https://your-live-domain.com/images/og-preview.jpg" />
   ```

3. **Regenerate the standalone QR Code PNG**:
   ```bash
   npm run generate-qr
   ```
   This updates `public/media/website-qr.png` to encode your live URL.

4. **Rebuild & Redeploy**:
   ```bash
   npm run build
   ```

---

## Deploying to Static Hosting (Free & Fast)

### Option A: Vercel (Recommended — 2 minutes)
1. Push this folder to a GitHub repository (or install Vercel CLI: `npm i -g vercel`).
2. Import the repository at [vercel.com/new](https://vercel.com/new) (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`), or run `vercel --prod` from this folder.
3. Copy your live `https://*.vercel.app` URL into `index.html` and `src/config/siteConfig.ts`, run `npm run generate-qr`, and redeploy so Open Graph previews and the standalone QR code point to your live domain.

### Option B: Netlify (Drag-and-Drop or Git)
1. Run `npm run build` locally.
2. Drag and drop the `dist/` folder directly onto [app.netlify.com/drop](https://app.netlify.com/drop), or connect your Git repo (`npm run build` → `dist`).

### Option C: Cloudflare Pages
1. Connect your Git repository in Cloudflare Dashboard → Workers & Pages → Create Pages project.
2. Set Build Command to `npm run build` and Output Directory to `dist`.

---

## Sharing on WhatsApp & WeChat

Because animated GIF files inside WhatsApp and WeChat cannot reliably embed clickable hyperlinks:
1. Send `christmas-greeting-card.gif` (or `christmas-greeting-card.mp4`) in your chat.
2. Immediately follow it with the ready-to-copy greeting message containing your live `https://...` URL (WhatsApp and WeChat automatically make the URL clickable and render the Open Graph card preview **"一份送給你的聖誕禮物 🎁"**).

---

## Biblical Accuracy Note

- Follows **Luke 2:1–20**, **Matthew 1:21**, **Matthew 2:1–12**, and **John 3:16**.
- Clearly distinguishes the shepherds' visit on the night of Jesus' birth (Luke 2) from the wise men's separate later visit to a house when Jesus was a young child (Matthew 2).
- Distinguishes biblical text from artistic tradition (such as wooden stable imagery and the traditional number "three" for the wise men).
- Uses the Traditional Chinese Union Version (和合本聖經, public domain) for Chinese scripture quotations, and original modern-language paraphrases for English.
