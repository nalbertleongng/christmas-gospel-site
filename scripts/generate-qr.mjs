import fs from 'node:fs';
import path from 'node:path';
import QRCode from 'qrcode';

const configFile = fs.readFileSync(path.resolve('src/config/siteConfig.ts'), 'utf8');
const match = configFile.match(/DEFAULT_SITE_URL\s*=\s*['"]([^'"]+)['"]/);
const url = process.argv[2] || (match ? match[1] : 'https://your-christmas-story.vercel.app');

const outPath = path.resolve('public/media/website-qr.png');
fs.mkdirSync(path.dirname(outPath), { recursive: true });

await QRCode.toFile(outPath, url, {
  type: 'png',
  width: 600,
  margin: 2,
  color: {
    dark: '#0B1530',
    light: '#FEF7E0',
  },
  errorCorrectionLevel: 'H',
});

console.log(`Generated QR code for ${url} -> ${outPath}`);
