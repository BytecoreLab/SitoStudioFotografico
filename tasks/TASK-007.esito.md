# Esito — TASK-007 · Header e menu della Home sul modello del riferimento

> Agente: Claude Frontend Engineer (Claude Code, app desktop) · 4 dicembre 2026 · Livello GUIDED, l'operatore
> non poteva seguire: lavoro in autonomia, lezione di ripasso in [lessons/TASK-007.lezione.md](../lessons/TASK-007.lezione.md).
> **Chiusa dall'operatore il 6 dicembre 2026** (vedi «Chiusura» in fondo).

## Che cosa è stato fatto

1. **ADR-002** ([docs/adr/ADR-002-navigazione.md](../docs/adr/ADR-002-navigazione.md)): registra la scelta
   dell'operatore (header completo solo in Home, solo il logo altrove, navigazione dal footer), l'elenco unico delle
   pagine e i due stati dell'header della Home.
2. **Elenco unico delle pagine** in `src/content/navigation.ts`: `NavLink { label, path }` e `navLinks`
   (Home, Portfolio, Lo Studio, Chi Sono, FAQ, Party Corner, Contatti), più `CONTACT_PATH`. Il footer di TASK-008
   lo legge già (la forma è stata concordata con la sessione di TASK-008).
3. **Header della Home** (`Navbar.tsx`):
   - **trasparente** sulla prima schermata, con logo bianco, link, «Contatti» a contorno bianco;
   - **barra chiara fissa** dopo la prima schermata: la decide un *sentinel* osservato da un `IntersectionObserver`,
     senza calcoli a ogni scroll;
   - il cambio di colore sulle zone `data-nav-theme="dark"` resta, ora con la classe di contesto `.on-dark` di
     `tokens.css` (testo bianco, `--gold-ink` chiaro);
   - pagina corrente con `aria-current="page"` (lo mette `NavLink` di React Router) e una linea d'oro sotto;
   - «Contatti» è un `OutlineButton` verso `/contatti`, tono chiaro sulla hero e scuro sulla barra;
   - icone social da `siteConfig` con `socialLinks()`: oggi non ce ne sono, quindi non si vede nulla;
   - Dashboard e Logout per l'admin, come prima.
4. **Menu a tutta pagina** (`SiteMenu.tsx`, sotto i 1100 px): finestra di dialogo montata nel `<body>` con un portal;
   focus su «Chiudi» all'apertura, focus trap con Tab e Maiusc+Tab, Esc chiude, scroll della pagina bloccato, alla
   chiusura il focus torna all'icona del menu. Si chiude anche cambiando pagina (tasto Indietro compreso) o
   allargando la finestra oltre la soglia. Rispetta «riduci animazioni».
5. **`SocialIcons.tsx`** (+ `social-icons.css`): icone Instagram/Facebook disegnate a filo, link in una nuova scheda con
   `rel="noopener noreferrer"`; senza profili non disegna niente. Lo usa anche il footer di TASK-008.
6. **`navbar.css` riscritto con i token** (`--header-h`, `--gutter`, `--fs-button`, `--ls-button`, `--gold-ink`,
   `--font-display`, `--ease-out`…): niente più colori scritti nel componente.
7. **Fuori dalla Home**: l'header resta il solo logo (nessun link, nessun pulsante, nessun menu). In più ora **non è
   fisso**: scorre via con la pagina. Prima restava sopra al contenuto e al footer, sovrapponendosi al logo e ai link
   del footer a 375 px (segnalato dalla sessione di TASK-008).

## Decisioni prese dall'agente (da confermare in review)

La task chiedeva di far scegliere all'operatore le varianti dell'header della Home; l'operatore non poteva seguire,
quindi le ho scelte io e le ho scritte nell'ADR-002, §4, con le alternative:

- **A2**: su schermo largo, link e «Contatti» già visibili sulla hero (bianchi), non solo nella barra fissa. Il
  riferimento alla lettera (A1) mostra lì solo social e icona del menu.
- **B1**: menu a tutta pagina su fondo chiaro, voci in Playfair 300 grandi.
- **C**: soglia fra link e icona del menu a **1100 px** (prima 980): con sei link e il pulsante, sotto si toccano.
  A 1100 px restano circa 150 px liberi fra logo e link.
- **Logo non fisso fuori dalla Home** (punto 7 sopra): cambiarlo è una riga in `navbar.css`.

## File toccati

| File | |
|---|---|
| `docs/adr/ADR-002-navigazione.md` | nuovo |
| `src/content/navigation.ts` | nuovo |
| `src/content/navigation.test.ts` | nuovo |
| `src/components/Navbar.tsx` | riscritto |
| `src/components/Navbar.test.tsx` | nuovo |
| `src/components/SiteMenu.tsx` | nuovo |
| `src/components/SocialIcons.tsx` | nuovo |
| `src/components/SocialIcons.test.tsx` | nuovo |
| `src/styles/navbar.css` | riscritto |
| `src/styles/social-icons.css` | nuovo |
| `lessons/TASK-007.lezione.md` | nuovo |
| `tasks/TASK-007.md`, `tasks/TASK-007.diario.md`, `tasks/TASK-007.esito.md` | esito, note, diario |

Non toccati: Footer (TASK-008), App.tsx, le pagine, `site.ts`, `tokens.css`, `docs/design-system.md`.

## Test

`npx vitest run`: **18 file, 255 test verdi** (prima della task: 13 file, 211 test; nel conto ci sono anche i test
nuovi di altre sessioni che lavorano nella stessa cartella).

Test nuovi di questa task (25):

- `Navbar.test.tsx` — tutti quelli richiesti dalla task:
  - da `/` il menu si apre, mostra tutte le pagine (testo e indirizzo, nell'ordine) e si chiude con Esc;
  - su `/about` (e `/progetti`, `/studio`, `/contatti`, `/party`) l'header ha solo il logo: un link, nessun pulsante,
    nessuna navigazione;
  - il link della pagina corrente ha `aria-current="page"`, gli altri no (nella barra e nel menu);
  - il pulsante Contatti punta a `/contatti` ed è l'unico «Contatti» della barra;
  - le icone social non compaiono quando `siteConfig` non ha i link;
  - più: chiusura con «Chiudi», blocco e ripristino dello scroll, focus trap e ritorno del focus, `aria-expanded`,
    passaggio trasparente → barra fissa → trasparente con un `IntersectionObserver` comandato dal test, nessun sentinel
    fuori dalla Home, Dashboard e Logout solo per l'admin.
- `SocialIcons.test.tsx`: niente senza profili; con profili finti un link per ognuno, nuova scheda, `rel` sicuro.
- `navigation.test.ts`: voci e ordine, indirizzi unici e assoluti, Contatti = `CONTACT_PATH`.

Altri controlli:

- `npx eslint` sui file della task: pulito.
- `npx tsc -b`: nessun errore nei file della task. **Il build intero oggi fallisce** per errori in
  `src/pages/AdminDashboard.tsx` (importa `createProject`, `updateProject`, `deleteProject` che
  `src/services/projects.ts` non esporta ancora) e in `src/App.test.tsx`: sono lavori in corso di altre sessioni
  (TASK-009/010/011) nella stessa cartella, non di questa task.
- **Browser**: per lo stesso motivo il dev server del progetto mostra una pagina bianca. Ho verificato in una copia
  dell'ultimo commit con i soli file di questa task (poi cancellata):
  - 1440 × 900: stato trasparente sulla hero; dopo la prima schermata barra `rgb(244, 245, 240)`, alta 88 px, logo
    nero, link antracite, Home sottolineata, Contatti a contorno scuro;
  - 1100 px: link e pulsante entrano (logo fino a 204 px, link da 353 px);
  - 375 × 812: logo e icona; menu a tutta pagina con tutte e sette le voci, focus su Chiudi, `body` con
    `overflow: hidden`; Esc lo chiude, lo scroll torna e il focus torna su «Apri il menu»; dopo la hero barra chiara
    alta 72 px con logo e icona scuri;
  - `/about` a 375 px: un solo link (`/`), nessun pulsante, header `position: absolute`.
  In quella copia i font di Fontsource tornavano 403 (la cartella `node_modules` era collegata da fuori), quindi i
  titoli uscivano in Georgia: nel progetto vero sono in Playfair.

## Che cosa resta

- **Review dell'operatore** delle varianti A2, B1, soglia 1100 px e logo non fisso fuori dalla Home (ADR-002 §4).
- **Ricontrollo nel browser del progetto vero** quando `AdminDashboard.tsx` e `services/projects.ts` tornano coerenti
  (font veri, footer di TASK-008 insieme all'header).
- `/faq` è in `navLinks` ma la pagina arriva con TASK-020: fino ad allora il link porta a una pagina vuota (la 404
  arriva con TASK-011).
- `docs/design-system.md` §1 dice ancora «Header in cima: … in Home come il riferimento (TASK-007)»: si può
  aggiungere il rimando a ADR-002 quando il file non è aperto da altre sessioni.
- Il test end-to-end con Playwright e axe (tastiera nel menu, contrasti nei due stati) spetta alla fase dei test.

## Chiusura

L'operatore ha fatto la review e ha chiuso la task il 6 dicembre 2026, anche in AI Company OS. Commit della fase 2 su `feature/aggiornamento-pagine`, pubblicato su GitHub e GitLab; suite completa verde (329 test), lint, tsc e build puliti. Le varianti dell'header della Home (A2, B1, soglia del menu a 1100 px) restano come in ADR-002.
