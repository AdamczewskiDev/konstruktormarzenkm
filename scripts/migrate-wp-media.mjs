// Jednorazowa migracja: albumy z /galeria-multimedia/ oraz zdjęcia stron stałych.
// Użycie: node scripts/migrate-wp-media.mjs
import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import * as cheerio from 'cheerio';

const BASE = 'https://konstruktormarzenkm.pl/wp-json/wp/v2';
const exists = (p) => access(p).then(() => true, () => false);
const slugify = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const fileName = (u) => path.basename(new URL(u).pathname).toLowerCase().replace(/[^a-z0-9._-]/g, '-');

async function download(url, dest) {
  if (await exists(dest)) return true;
  // preferuj wersję ≤1536 px, jeśli istnieje
  for (const candidate of [url.replace(/(-scaled)?(\.\w+)$/, '-1536x1536$2'), url]) {
    const r = await fetch(candidate);
    if (r.ok && (r.headers.get('content-type') || '').startsWith('image/')) {
      await writeFile(dest, Buffer.from(await r.arrayBuffer()));
      return true;
    }
  }
  console.warn('  ! nie pobrano', url);
  return false;
}

const pages = await (await fetch(`${BASE}/pages?per_page=100`)).json();
const bySlug = Object.fromEntries(pages.map((p) => [p.slug, p]));

// 1. Albumy galerii
const $ = cheerio.load(bySlug['galeria-multimedia'].content.rendered);
const titles = {};
$('.elementor-gallery-title[data-gallery-index]').each((_, el) => {
  titles[$(el).attr('data-gallery-index')] = $(el).text().replace(/\s+/g, ' ').trim();
});
const albums = {};
$('.e-gallery-item').each((_, el) => {
  const tag = $(el).attr('data-e-gallery-tags');
  (albums[tag] ??= []).push($(el).attr('href'));
});
let order = 0;
for (const [tag, urls] of Object.entries(albums)) {
  const title = titles[tag] ?? titles[String(Number(tag) + 1)] ?? `Album ${tag}`;
  const dir = path.resolve('src/content/galeria', slugify(title.replace(/["„”]/g, '')));
  await mkdir(dir, { recursive: true });
  const files = [];
  for (const u of [...new Set(urls)]) {
    const f = fileName(u);
    if (await download(u, path.join(dir, f))) files.push(f);
  }
  const fm = ['---', `title: ${JSON.stringify(title)}`, `order: ${order++}`, 'photos:', ...files.map((f) => `  - ./${f}`), '---', ''];
  await writeFile(path.join(dir, 'index.md'), fm.join('\n'));
  console.log(`✓ album "${title}" (${files.length})`);
}

// 2. Zdjęcia stron stałych
for (const slug of ['o-mnie', 'warsztaty-i-projekty-edukacyjne', 'teatr-jednego-karola']) {
  const html = bySlug[slug].content.rendered + (await (await fetch(`https://konstruktormarzenkm.pl/${slug}/`)).text());
  const urls = [...new Set((html.match(/https:\/\/konstruktormarzenkm\.pl\/wp-content\/uploads\/[^"'\s)&,]+\.(?:jpe?g|png|webp)/g) || [])
    .filter((u) => !/-\d+x\d+\./.test(u) && !/Konstruktor-Marzen/i.test(u)))];
  const dir = path.resolve('src/assets/strony', slug);
  await mkdir(dir, { recursive: true });
  for (const u of urls) await download(u, path.join(dir, fileName(u)));
  console.log(`✓ ${slug}: ${urls.length} zdjęć`);
}

// 3. Logo
await mkdir(path.resolve('src/assets/brand'), { recursive: true });
await download('https://konstruktormarzenkm.pl/wp-content/uploads/2025/11/1Konstruktor-Marzen1-e1762430705850.png', path.resolve('src/assets/brand/logo.png'));
await download('https://konstruktormarzenkm.pl/wp-content/uploads/2025/11/4Konstruktor-Marzen1-e1762431267626.png', path.resolve('src/assets/brand/logo-alt.png'));
console.log('✓ logo');
