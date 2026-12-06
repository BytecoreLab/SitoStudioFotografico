# Esito — TASK-011 · Metadati per pagina e pagina 404

> Agente: Claude Frontend Engineer (Claude Code). Data: 4 dicembre 2026. Modalità: GUIDED, operatore non presente
> (implementazione in autonomia + lezione di ripasso in `lessons/TASK-011.lezione.md`).
> **Chiusa dall'operatore il 6 dicembre 2026** (vedi «Chiusura» in fondo).

## Cosa è stato fatto

1. **index.html**: `lang="it"`, titolo e descrizione reali (gli stessi della Home), tag Open Graph di base,
   `theme-color`, icone nuove. I tag di base hanno `data-static-seo`: servono a chi non esegue JavaScript
   (anteprime di WhatsApp e Facebook); quando l'app parte `src/main.tsx` li toglie (`removeStaticSeoTags`),
   così nella `<head>` non ci sono mai due `<title>`.
2. **Seo** (`src/components/Seo.tsx`), contratto `{ title, description, image?, noindex? }`: usa i tag nativi di
   React 19 (`<title>`, `<meta>`, `<link rel="canonical">`), che React porta da solo nella `<head>`.
   Aggiunge « · Michele De Marco» al titolo, scrive `og:title/description/url/image/locale/site_name` con indirizzi
   assoluti e `twitter:card`. Funziona anche fuori da un Router (serve ai test di TASK-010 che montano
   AdminDashboard da solo). `noindex` è un'aggiunta al contratto della task, usata da login, admin e 404.
3. **Testi in un solo posto**: `src/content/seo.ts` (`pageMeta`, `defaultMeta`, `fullTitle`, `absoluteUrl`).
   Solo fatti verificati (nome, Campania, servizi); la descrizione del Party Corner non dice che cosa offre
   (ancora da chiedere a Michele).
4. **Seo in ogni pagina**: Home, Portfolio, Studio, Chi Sono, Contatti, Party Corner, Login e Admin (noindex),
   Progetto (titolo, introduzione o descrizione e copertina del progetto), Categoria (nome, descrizione, copertina).
5. **Icone dal logo**: `scripts/genera-icone.py` ritaglia la fotocamera da `Main Logo (6)nero.png`, ingrossa le
   linee e scrive `public/favicon.ico` (16/32/48), `favicon-192.png`, `apple-touch-icon.png` (antracite su
   `--bg-primary`). Tolto `public/favicon.svg` di Vite.
6. **og:image**: `public/og-image.jpg`, 1200×630, 112 KB, ritaglio di `src/assets/hero/02-sposa-terrazza.jpg`
   (già in uso nella hero, non dai reportage che aspettano il consenso).
7. **robots.txt** (chiude /login e /admin, indica la sitemap) e **sitemap.xml** (tutte le voci di `navLinks`,
   compresa `/faq`, più le due categorie).
8. **NotFound** (`src/pages/NotFound.tsx` + `src/styles/not-found.css`), contratto `{ title?, message? }`:
   Eyebrow «Errore 404», DisplayHeading h1 «Pagina *non trovata*», lineetta oro, messaggio, due OutlineButton
   verso `/` e `/progetti`, animazioni dai preset (ridotte se il sistema lo chiede), noindex.
   Usata dalla `Route path="*"`, da `SingleProject` con un id inesistente («Progetto non trovato») e da
   `CategoryView` con uno slug inesistente («Categoria non trovata»: prima mostrava lo slug grezzo).

## File toccati

Nuovi: `src/components/Seo.tsx`, `src/components/Seo.test.tsx`, `src/content/seo.ts`, `src/content/seo.test.ts`,
`src/lib/staticSeo.ts`, `src/lib/staticSeo.test.ts`, `src/pages/NotFound.tsx`, `src/pages/NotFound.test.tsx`,
`src/styles/not-found.css`, `src/App.seo.test.tsx`, `scripts/genera-icone.py`, `public/favicon.ico`,
`public/favicon-192.png`, `public/apple-touch-icon.png`, `public/og-image.jpg`, `public/robots.txt`,
`public/sitemap.xml`, `lessons/TASK-011.lezione.md`.

Modificati: `index.html`, `src/main.tsx`, `src/App.tsx`, `src/pages/{Home,Projects,Studio,About,Contact,PartyCorner,Login,AdminDashboard,SingleProject,CategoryView}.tsx`
(solo l'import e la riga `<Seo …/>`; in SingleProject e CategoryView anche il ramo «non trovato»).

Eliminati: `public/favicon.svg`.

**Attenzione per la review**: mentre lavoravo, un'altra task (TASK-009/010) stava modificando gli stessi file
(`SingleProject`, `CategoryView`, `AdminDashboard`, `Projects`). Ho fatto modifiche piccole e puntuali sopra la
loro versione; al commit conviene separare le righe di TASK-011 da quelle delle altre task.

## Test

- `npx vitest run`: **26 file, 329 test, tutti verdi** (compresi quelli delle altre task in corso).
  Nuovi di questa task:
  - `App.seo.test.tsx`: ogni route (11, compresi progetto, categorie e indirizzo sbagliato) imposta il
    `document.title` atteso, con un solo `<title>` e una sola descrizione.
  - `NotFound.test.tsx`: route inesistente, indirizzo lungo sbagliato, progetto e categoria inesistenti mostrano
    la 404 con i link a `/` e `/progetti`; props personalizzate; noindex.
  - `content/seo.test.ts`: `index.html` ha `lang='it'`, nessuna traccia di Vite in titolo e icone, icone e
    og-image esistono, titolo/descrizione uguali a `defaultMeta`; la sitemap contiene esattamente le route
    pubbliche (con `/faq`), non /login e /admin; robots.txt coerente; lunghezze di titoli e descrizioni.
  - `Seo.test.tsx`, `staticSeo.test.ts`.
- `npx tsc -b`: nessun errore. `eslint` sui file toccati: nessun errore.
- `vite build` + `vite preview`: index.html con `lang="it"`; icone, og-image, robots e sitemap serviti (200).
- **Non fatto**: controllo visivo nel browser della 404 (estensione Chrome non collegata). Da guardare in review
  su desktop e telefono: `npm run dev` → `http://localhost:5173/qualunque-cosa`.

## Cosa resta / debiti

- **Dominio**: hosting non ancora scelto (MASTER_PROMPT lo esclude). `sitemap.xml` e `robots.txt` usano il
  segnaposto `https://dominio-da-definire.example`: va sostituito al deploy. Seo invece usa l'origine reale del browser.
- **Anteprime senza JavaScript**: WhatsApp, Facebook & co. vedono solo i tag di `index.html` (quelli della Home)
  per ogni indirizzo. Per anteprime per pagina servono prerendering o SSR: esclusi dalla task, da valutare in un ADR.
- **Stato HTTP della 404**: è una SPA, quindi un indirizzo sbagliato risponde 200 con la pagina 404 (soft 404;
  il `noindex` limita il danno). Si corregge nella configurazione dell'hosting.
- **Progetti nella sitemap**: `/progetti/:id` arrivano da Supabase e non ci sono; servirebbe generarla alla build.
- `public/icons.svg` è lo sprite del template Vite (icone social), non usato da nessun file: si può eliminare.
- La favicon a 16 px è leggibile ma impastata; se Michele ha un monogramma o un'icona dedicata, si sostituisce
  rilanciando `python scripts/genera-icone.py` con un altro ritaglio.
- Finché la lettura di un progetto è in corso la scheda dice «Portfolio · Michele De Marco».

## Chiusura

L'operatore ha fatto la review e ha chiuso la task il 6 dicembre 2026, anche in AI Company OS. Commit della fase 2 su `feature/aggiornamento-pagine`, pubblicato su GitHub e GitLab; suite completa verde (329 test), lint, tsc e build puliti. Dominio segnaposto, anteprime per pagina e stato HTTP della 404 restano per il rilascio (fase 6).
