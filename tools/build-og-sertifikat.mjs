// node tools/build-og-sertifikat.mjs  (server lokal harus jalan: BASE=http://127.0.0.1:8080)
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto((process.env.BASE || 'http://127.0.0.1:8080') + '/tools/og-sertifikat.html', { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: new URL('../og-sertifikat.png', import.meta.url).pathname });
await b.close();
