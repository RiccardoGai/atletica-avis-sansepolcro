@AGENTS.md

# Atletica Avis Sansepolcro website

New website of Atletica Avis Sansepolcro ASD (track and field club, Sansepolcro AR), replacing the old Drupal site at www.atleticaavissansepolcro.it/run.

## Language

- Code (identifiers, file names, CSS classes, comments) and developer docs: English.
- Everything people read on the site and in the Studio (page text, labels, Studio titles and descriptions, script output): Italian, in plain words, because the readers are not technical. Talk to the user in Italian.
- Page URLs stay Italian (`/notizie`, `/gran-prix`, `/tesserati`…): their folders under `src/app/(site)/` keep Italian names.
- Sanity stores Italian type and field names (`articolo`, `titolo`, `cognome`…) and Italian values (race types, categories, sections). They are not renamed: the GROQ queries in `src/lib/queries.ts` alias them to English (`"title": titolo`). Never write an English field name into Sanity.

## Stack

- Next.js 16 (App Router, `src/`), React 19, TypeScript. Read the note in `AGENTS.md`: this Next version differs from what you may know.
- Sanity (free plan) as CMS, Studio embedded at `/studio`. Project `xmn0962y`, dataset `production`.
- Planned hosting: Vercel (Hobby plan). Domain at Aruba: do not touch the mail MX records.
- Zero budget: no paid services.

## Design

Approved design in `design/` (see `design/README.md` for colours, fonts, components and what to avoid).
Browsable style guide at `/styleguide` (src/app/styleguide): only with `npm run dev`; in production it answers 404 (`notFound()` when `NODE_ENV === 'production'`).
Styling with Tailwind CSS v4 (loader `@tailwindcss/turbopack` in `next.config.ts`, no `tailwind.config`). In `src/app/globals.css`: colours and sizes in `@theme` (e.g. `bg-action`, `text-blue-900`, `rounded-box`, `px-gutter`), a few base rules and the repeated components (`.wrap`, `.display`, `.ribbon`, `.button`, `.tab`, `.panel`, `.news-card`, `.standings`, `.hall-of-fame`, `.rich-text` for text coming from Sanity). Everything else is written with Tailwind classes in the JSX, not with `style={{}}`.

- No Tailwind preflight: the Studio shares the root layout.
- No `text-sm`, `text-xl`… (removed from the theme, they change the line height): use the exact size, e.g. `text-[44px]`.
- Breakpoints (min-width): `xs` 560, `sm` 640, `md` 760, `lg` 860, `xl` 1080, `menu` 1100.
- Fonts in `src/fonts` (no Google Fonts from the browser), loaded with next/font as `--font-bebas` and `--font-poppins`.

## Structure

- `src/app/(site)/` pages: home, `notizie`, `notizie/[slug]`, `gran-prix`, `gran-prix/[year]`, `tesserati`, `settore-giovanile`, `tesseramento`.
- `src/components/` `Header`, `Menu`, `Footer`, `PageHero`, `NewsCard`, `RichText`, `SanityPhoto`, `GranPrixPage`.
- `src/lib/` data and logic: `sanity.ts` (read-only client; `fetchSanity()` does not break the page if Sanity is down), `queries.ts`, `granPrix.ts` (pure scoring), `granPrixData.ts`, `members.ts`, `fidal.ts`, `format.ts`.
- `src/sanity/schemaTypes/` Studio schemas. Singletons: `impostazioniSito`, `alboDoroGranPrix`, `tesseramento` (text and forms to download), `settoreGiovanile` (text, courses by age, flyers to download), `paginaSponsor` ("become a sponsor" box: title, text, presentation to download).
- Gran Prix in Sanity: `stagioneGranPrix` (dates, regulations, point values) and `granPrixAtleta` (one card per athlete and season with their races: name, date, type, km, friendly race). In the Studio: Gran Prix → Schede atleti per stagione. Points, bonus and standings are computed by the site (`src/lib/granPrix.ts`).
- `scripts/sync-members.ts` updates the members from the club's FIDAL page.

## Commands

- `npm run dev`, `npm run build`, `npm run lint`, `npm run lint:fix`
- `npm run format` (Prettier, also sorts Tailwind classes), `npm run format:check`
- `npm test` tests for `src/lib` (node --test with strip-types; tests are `.test.mjs` files importing the `.ts` files)
- `npm run members` dry run of the FIDAL member update; `npm run members:write` writes to Sanity
- Data import: `npx sanity dataset import file.ndjson production --replace` (uses the `npx sanity login` session)

## Important rules

- **Privacy**: the free Sanity dataset is public. Never put dates of birth, membership numbers, medical certificates or other personal data in Sanity. Athletes only have surname, name, FIDAL category, Gran Prix category, year, active. The athlete document id is `atleta-<surname>-<name>` with no year.
- **Members**: first and last name of everyone is shown, as FIDAL does. Track and field only, no triathlon. Former members have `attivo: false` and stay in the Gran Prix.
- **Gran Prix**: 1 point per km (up to ,5 rounds down), from 2027 only running gives points (`triathlonDaPunti: false` in the season); up to 2026 also sprint triathlon/duathlon 10, olympic 20, 70.3 50, Ironman 100; A races (Notturna, Cross sotto le Mura; Triathlon Altotevere up to 2026) 50 fixed points for runners and organisers; friendly races (B) points doubled; bonus at 10 races +10, at 20 another +20, at 30 another +30 and so on (every card row counts as a race). Categories: A born 1977 or later, B 1966–1976, C 1965 or earlier, D women. No minimum number of races.
- The official 2026 standings were copied into the athlete cards (km = race points, A races worth 50): the site's computation gives the same official totals. One structure for all seasons. The card's category applies to that season (e.g. Del Siena in B in 2026).
- No calendar/events: it was removed.
- No fallback content in the code: texts and Gran Prix values are read only from Sanity. If a season's point values are incomplete the standings are not shown.
- Never put tokens or keys in the code or in `NEXT_PUBLIC_` variables. `SANITY_API_WRITE_TOKEN` in `.env` is only for scripts run by hand; it must not go to Vercel as a public variable.

## To do

- Youth section: fee still missing in the `settoreGiovanile` singleton.
- Board, About us: to be decided.
- Final logo (`public/logo.png` is the old one).
- Photos in `public/foto`: check consent and author.
- Publish on Vercel, DNS at Aruba, redirects from the old `/run/...` URLs.
- Old site: the page with members' personal data (node 22) must stay offline; remove `flushcache.php` from the server and change the database password.
