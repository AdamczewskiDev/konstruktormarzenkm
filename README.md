# Konstruktor Marzeń KM — strona www

Statyczna strona Astro, hostowana na Cloudflare Pages, z panelem publikacji Sveltia CMS (`/admin/`).
Decyzja i uzasadnienie: [`_bmad-output/planning-artifacts/architecture/architecture.md`](../_bmad-output/planning-artifacts/architecture/architecture.md).
Instrukcja dla autora: [`docs/INSTRUKCJA-PUBLIKOWANIA.md`](docs/INSTRUKCJA-PUBLIKOWANIA.md).

## Praca lokalna

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # wynik w dist/
npm run preview
```

## Gdzie co jest

| Co | Gdzie |
|---|---|
| Aktualności (edytuje Karol przez `/admin/`) | `src/content/aktualnosci/<slug>/index.md` + zdjęcia w tym samym folderze |
| Albumy galerii | `src/content/galeria/<album>/index.md` |
| Telefon, e-mail, grupy, opinie, liczby | `src/data/site.ts` |
| Strony stałe | `src/pages/*.astro` |
| Wygląd (kolory, fonty) | `src/styles/global.css` |
| Konfiguracja panelu | `public/admin/config.yml` |
| Przekierowania 301 / nagłówki | `public/_redirects`, `public/_headers` |

Adresy wpisów są takie jak w WordPressie (`/RRRR/MM/DD/slug/`), więc linki z Google i Facebooka działają bez zmian.

## Uruchomienie (jednorazowo)

1. **Repozytorium GitHub** — utwórz prywatne repo (np. `konstruktormarzenkm`) i wypchnij katalog `site/` jako jego root.
2. **Konto GitHub dla Karola** — załóż/użyj jego konta i dodaj je jako *collaborator* (Write) do repo.
3. **Cloudflare Pages** — Workers & Pages → Create → Pages → Connect to Git → wybierz repo.
   Build command: `npm run build`, output: `dist`, zmienna `NODE_VERSION=22`. Plan Free.
4. **Logowanie do panelu (OAuth)** — wdróż darmowy Worker [`sveltia-cms-auth`](https://github.com/sveltia/sveltia-cms-auth) (przycisk „Deploy to Cloudflare”), utwórz GitHub OAuth App z callbackiem `https://<worker>/callback`, ustaw `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `ALLOWED_DOMAINS=konstruktormarzenkm.pl,*.pages.dev`.
   Następnie w `public/admin/config.yml` uzupełnij `repo` i `base_url`.
5. **Akceptacja na podglądzie** `*.pages.dev` — przejście z Karolem przez stronę i próbna publikacja (PRD SM-2).
6. **Domena** — Pages → Custom domains → `konstruktormarzenkm.pl` i `www`; zmiana DNS u rejestratora wg instrukcji Cloudflare. Stary WordPress można wyłączyć dopiero po kilku dniach poprawnego działania.
7. **Po starcie** — Google Search Console: dodaj właściwość, zgłoś `sitemap-index.xml`; powtórz PageSpeed (PRD SM-3).

## Migracja z WordPressa

Treści pobrano z publicznego REST API skryptami `scripts/migrate-wp.mjs` (aktualności) i `scripts/migrate-wp-media.mjs` (galeria, zdjęcia stron, logo). Są idempotentne — można je uruchomić ponownie tuż przed przełączeniem domeny, żeby dociągnąć nowe wpisy:

```sh
node scripts/migrate-wp.mjs && node scripts/migrate-wp-media.mjs
```
