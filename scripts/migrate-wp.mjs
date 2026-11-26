// Jednorazowa migracja aktualności z publicznego API WordPressa do src/content/aktualnosci/<slug>/index.md
// Użycie: node scripts/migrate-wp.mjs   (idempotentne — pomija już pobrane pliki)
import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import * as cheerio from 'cheerio';
import TurndownService from 'turndown';

const BASE = 'https://konstruktormarzenkm.pl/wp-json/wp/v2';
const OUT = path.resolve('src/content/aktualnosci');
const MAX_W = 1600;

const getJson = async (url) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
};
const exists = (p) => access(p).then(() => true, () => false);

// 1. Mapa: bazowa nazwa pliku (bez -WxH/-scaled) -> najlepszy URL ≤ MAX_W
const media = [];
for (let page = 1; ; page++) {
  const r = await fetch(`${BASE}/media?per_page=100&page=${page}&_fields=source_url,media_details,alt_text`);
  if (!r.ok) break;
  const batch = await r.json();
  if (!batch.length) break;
  media.push(...batch);
}
const baseName = (u) => path.basename(new URL(u).pathname).replace(/-(\d+x\d+|scaled)(?=\.\w+$)/, '').replace(/-e\d{10,}(?=\.\w+$)/, '');
const best = new Map();
for (const m of media) {
  const sizes = Object.values(m.media_details?.sizes ?? {});
  const fits = sizes.filter((s) => s.width <= MAX_W).sort((a, b) => b.width - a.width);
  const full = m.media_details?.width <= MAX_W ? m.source_url : (fits[0]?.source_url ?? m.source_url);
  best.set(baseName(m.source_url), { url: full, alt: m.alt_text });
}
console.log(`media: ${media.length}`);
const resolve = (u) => best.get(baseName(u))?.url ?? u.replace(/-(\d+x\d+)(?=\.\w+$)/, '');

// 2. Wpisy
const posts = await getJson(`${BASE}/posts?per_page=100&_embed=wp:featuredmedia`);
const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-' });
td.remove(['style', 'script']);
td.addRule('fbLinks', {
  filter: (n) => n.nodeName === 'A' && /facebook\.com\/(hashtag|profile|[^/]+\?__cft__)/.test(n.getAttribute('href') || ''),
  replacement: (content) => content,
});

const decode = (s) => cheerio.load(`<p>${s}</p>`)('p').text().trim();
const yamlStr = (s) => JSON.stringify(s);

async function download(url, dir, used) {
  let name = path.basename(new URL(url).pathname).toLowerCase().replace(/[^a-z0-9._-]/g, '-');
  while (used.has(name)) name = name.replace(/(\.\w+)$/, '-1$1');
  used.add(name);
  const dest = path.join(dir, name);
  if (!(await exists(dest))) {
    const r = await fetch(url);
    if (!r.ok) { console.warn(`  ! ${r.status} ${url}`); return null; }
    await writeFile(dest, Buffer.from(await r.arrayBuffer()));
  }
  return name;
}

for (const p of posts) {
  const slug = p.slug;
  const dir = path.join(OUT, slug);
  await mkdir(dir, { recursive: true });
  const used = new Set();
  const $ = cheerio.load(p.content.rendered);

  // galerie -> lista zdjęć
  const gallery = [];
  for (const img of $('.gallery img, .wp-block-gallery img').toArray()) gallery.push(resolve($(img).attr('src')));
  $('.gallery, .wp-block-gallery').remove();

  // pozostałe obrazy w treści
  const inline = [];
  $('img').each((_, img) => {
    const u = resolve($(img).attr('src'));
    const token = `@@IMG${inline.length}@@`;
    inline.push(u);
    $(img).closest('a').length ? $(img).closest('a').replaceWith(`<p>${token}</p>`) : $(img).replaceWith(`<p>${token}</p>`);
  });
  // odchudzenie HTML z Facebooka
  $('[class]').removeAttr('class');
  $('div[dir="auto"]').each((_, d) => $(d).replaceWith(`<p>${$(d).html()}</p>`));

  let md = td.turndown($.html()).replace(/\n{3,}/g, '\n\n').trim();

  const fmUrl = p._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const cover = fmUrl ? await download(resolve(fmUrl), dir, used) : null;
  for (let i = 0; i < inline.length; i++) {
    const f = await download(inline[i], dir, used);
    md = md.replace(`@@IMG${i}@@`, f ? `![](./${f})` : '');
  }
  const galFiles = [];
  for (const u of gallery) { const f = await download(u, dir, used); if (f) galFiles.push(f); }

  const fm = [
    '---',
    `title: ${yamlStr(decode(p.title.rendered))}`,
    `date: ${p.date.slice(0, 10)}`,
    cover ? `image: ./${cover}` : null,
    `wp_url: ${yamlStr(p.link)}`,
    galFiles.length ? 'gallery:\n' + galFiles.map((f) => `  - ./${f}`).join('\n') : null,
    '---',
  ].filter(Boolean).join('\n');
  await writeFile(path.join(dir, 'index.md'), `${fm}\n\n${md}\n`);
  console.log(`✓ ${slug} (${inline.length} w treści, ${galFiles.length} w galerii)`);
}
