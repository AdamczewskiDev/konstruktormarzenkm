# Konstruktor Marzeń KM — strona www

Statyczna strona Astro, hostowana na GitHub Pages, z panelem publikacji Sveltia CMS (`/admin/`).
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
| Przekierowania starych adresów | `src/pages/404.astro` |

Adresy wpisów są takie jak w WordPressie (`/RRRR/MM/DD/slug/`), więc linki z Google i Facebooka działają bez zmian.

## Uruchomienie (jednorazowo)

Hosting: **GitHub Pages** (darmowy dla publicznego repo). Każdy push na `main` buduje i publikuje stronę przez `.github/workflows/deploy.yml`.

1. **Repozytorium** — publiczne `AdamczewskiDev/konstruktormarzenkm`; Settings → Pages → Source: **GitHub Actions**.
2. **Podgląd** — `https://adamczewskidev.github.io/konstruktormarzenkm/` (z `noindex`). Workflow sam ustawia `SITE_URL`/`BASE_PATH` z `actions/configure-pages`, dlatego linki wewnętrzne idą przez `u()` z `src/lib/url.ts`.
3. **Konto GitHub dla Karola** — dodaj jako *collaborator* (Write). Logowanie do `/admin/` tokenem: Karol tworzy *fine-grained personal access token* (Settings → Developer settings → Personal access tokens → Fine-grained) z dostępem tylko do tego repo i uprawnieniem **Contents: Read and write**, potem w panelu „Sign In with Token”.
4. **Akceptacja na podglądzie** — przejście z Karolem przez stronę i próbna publikacja (PRD SM-2).
5. **Domena** — Settings → Pages → Custom domain: `konstruktormarzenkm.pl`, potem u rejestratora DNS: rekordy `A` dla `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` oraz `CNAME` dla `www` → `adamczewskidev.github.io`. Po weryfikacji zaznacz **Enforce HTTPS** i uruchom workflow ponownie (Actions → Run workflow), żeby zbudować stronę bez prefiksu `/konstruktormarzenkm/`. Stary WordPress można wyłączyć dopiero po kilku dniach poprawnego działania.
6. **Przekierowania starych adresów WordPressa** — GitHub Pages nie ma przekierowań serwerowych; obsługuje je skrypt w `src/pages/404.astro`.
7. **Po starcie** — Google Search Console: dodaj właściwość, zgłoś `sitemap-index.xml`; powtórz PageSpeed (PRD SM-3).

## Migracja z WordPressa

Treści pobrano z publicznego REST API skryptami `scripts/migrate-wp.mjs` (aktualności) i `scripts/migrate-wp-media.mjs` (galeria, zdjęcia stron, logo). Są idempotentne — można je uruchomić ponownie tuż przed przełączeniem domeny, żeby dociągnąć nowe wpisy:

```sh
node scripts/migrate-wp.mjs && node scripts/migrate-wp-media.mjs
```
