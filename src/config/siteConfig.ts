/**
 * Central Website Configuration
 * ------------------------------------------------------------
 * After deploying to Vercel, Netlify, Cloudflare Pages, or
 * GitHub Pages, update DEFAULT_SITE_URL below AND update the
 * og:url / og:image meta tags in index.html, then re-run:
 *   npm run generate-qr
 * to refresh public/media/website-qr.png for your live URL.
 */
export const DEFAULT_SITE_URL = 'https://nalbertleongng.github.io/christmas-gospel-site';

export function getActiveSiteUrl(): string {
  if (typeof window !== 'undefined') {
    const { protocol, hostname, origin, pathname } = window.location;
    const isLocal =
      protocol === 'file:' ||
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname.endsWith('.local');
    if (!isLocal && origin) {
      const cleanPath = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
      return `${origin}${cleanPath}`;
    }
  }
  return DEFAULT_SITE_URL;
}

export function buildWhatsAppMessage(url: string, lang: 'zh' | 'en'): string {
  if (lang === 'en') {
    return `🎄 Merry Christmas!

I'd love to share a special Christmas gift with you this year ❤️

It's a short illustrated story about love, hope, and the birth of Jesus.

May this blessing bring warmth and peace to your heart.

✨ Tap here to open:
${url}`;
  }

  return `🎄 聖誕快樂！

今年想送你一份特別的聖誕禮物 ❤️

這是一個關於愛、希望和耶穌降生的小故事。

希望這份祝福能帶給你溫暖。

✨ 點擊這裡看看：
${url}`;
}
