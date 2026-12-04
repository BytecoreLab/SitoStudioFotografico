# Esito — TASK-005 · Raccogli dati e testi in src/content senza dati inventati

> Agente: Claude Backend Engineer, sottoagente di Claude Software Engineer (Claude Code, app desktop) ·
> 29 novembre 2026 · HITL GUIDED, operatore non presente: lavoro in autonomia, con la lezione di ripasso in
> `lessons/TASK-005.lezione.md`. Durante il lavoro l'operatore ha scritto in chat «Elimina la sezione droni».
> **Stato: DONE** — chiusa dall'operatore in AI Company OS il 4 dicembre 2026, dopo la review.

## Che cosa è stato fatto

1. **Tipi e dati in `src/content/`**, uno per file:
   - `site.ts` — `SiteConfig` e `siteConfig`: nome «Michele De Marco», claim «Emozioni da rivivere per sempre.»
     (titolo della hero di oggi), area «Campania» (MASTER_PROMPT). **Email, telefono, indirizzo, orari, P.IVA,
     Instagram e Facebook vuoti** (`undefined`), scritti uno per uno perché si veda che cosa manca. Due aiutanti,
     `contactChannels(config)` e `socialLinks(config)`, restituiscono solo i canali presenti (un campo `''` o di soli
     spazi conta come vuoto; il telefono diventa un link `tel:` con le sole cifre).
   - `categories.ts` — `Category`, `CategorySlug`, `categories`, `categoryBySlug(slug)`. Due categorie: Matrimoni (con
     copertina provvisoria `galleria-2-velo-tramonto.jpg`) e Feste ed Eventi (copertina vuota, da TASK-006).
   - `services.ts` — `ServiceId`, `Service`, `services`: Fotografia Matrimoniale, Videomaking, Feste ed Eventi, Servizi
     Corporate, con id stabili `matrimonio`, `video`, `eventi`, `corporate`. `party` è nel tipo ma non nell'elenco
     (arriva con il brief di TASK-021). `video`, `eventi` e `corporate` sono `provisional`.
   - `testimonials.ts` — `Testimonial` (con `consent: true` obbligatorio), elenco vuoto, `hasTestimonials()`.
   - `press.ts` — `PressMention`, elenco vuoto, `hasPressMentions()`.
   - `faq.ts` — `FaqItem` e 9 domande proposte (disponibilità, prenotazione e acconto, tempi di consegna, numero di
     foto, trasferte, video, incontro, album, feste ed eventi), tutte `provisional`, **nessuna risposta**.
2. **Pagine collegate alla fonte unica**, senza rifacimento grafico:
   - `Projects.tsx` — la barra «Vai a» legge `categories`; tolto l'elenco scritto a mano.
   - `CategoryView.tsx` — usa `categoryBySlug`; tolto `slugToCategory`. Slug sconosciuto: comportamento invariato.
   - `Studio.tsx` — i servizi vengono da `services.ts`; le icone restano qui (grafica); «Il Team» e «Tecnica e Passione»
     restano come `studioNotes` locali (testi sullo studio, TASK-019).
   - `Contact.tsx` — **tolti telefono, email, indirizzo, orari e link generici di esempio**. La colonna «Informazioni»
     mostra solo i dati presenti in `siteConfig`; con nessun dato sparisce e il modulo resta da solo, centrato. Le opzioni
     del «Servizio di interesse» vengono da `services.ts`, con l'id come valore.
3. **Sezione Video & Drone eliminata** (richiesta dell'operatore): categoria tolta, servizio rinominato «Videomaking»
   senza la frase sul drone, tolti «dronisti» da Lo Studio, «riprese con drone» da Chi Sono (`About.tsx`) e l'opzione
   «Video & Drone» dalle due tendine di `AdminDashboard.tsx`.
4. **`docs/PAGES_AUDIT.md`**: nuova sezione «Campi vuoti in `src/content`» (file, campo, stato, domanda per Michele,
   dove comparirà) e la decisione sul drone con l'elenco di ciò che resta da allineare.

## File toccati

| File | Che cosa |
|---|---|
| `src/content/site.ts` | nuovo |
| `src/content/categories.ts` | nuovo |
| `src/content/services.ts` | nuovo |
| `src/content/testimonials.ts` | nuovo |
| `src/content/press.ts` | nuovo |
| `src/content/faq.ts` | nuovo |
| `src/content/site.test.ts` | nuovo: 15 test |
| `src/content/categories.test.tsx` | nuovo: 7 test |
| `src/content/lists.test.ts` | nuovo: 8 test |
| `src/pages/Contact.test.tsx` | nuovo: 2 test |
| `src/pages/Projects.tsx` | categorie da `categories.ts` |
| `src/pages/CategoryView.tsx` | `categoryBySlug` |
| `src/pages/Studio.tsx` | servizi da `services.ts`, «dronisti» tolto |
| `src/pages/Contact.tsx` | dati di esempio tolti, canali da `siteConfig`, servizi da `services.ts` |
| `src/pages/About.tsx` | tolto «e riprese con drone» |
| `src/pages/AdminDashboard.tsx` | tolta l'opzione «Video & Drone» (2 tendine) |
| `docs/PAGES_AUDIT.md` | campi vuoti e decisione sul drone |
| `tasks/TASK-005.md` | *Esito* e *Note* |
| `tasks/TASK-005.diario.md` | diario |
| `lessons/TASK-005.lezione.md` | lezione di ripasso |

## Test eseguiti

- **Test richiesti dalla task**, tutti verdi:
  - `categoryBySlug restituisce undefined per uno slug sconosciuto` (anche per `undefined` e per `video-drone`);
  - `con testimonials vuoto hasTestimonials restituisce false`;
  - `nessun campo facoltativo contiene un numero, una email o un indirizzo segnaposto`, più una **scansione di tutti i
    file `.ts`/`.tsx` di `src`** (test esclusi) che cerca i segnaposto noti e i link alla sola home di Instagram o
    Facebook. Sul `Contact.tsx` committato (`git show HEAD:src/pages/Contact.tsx`) la scansione avrebbe trovato 6 righe:
    sarebbe stata rossa per la ragione giusta.
- **Test in più**: aiutanti `contactChannels`/`socialLinks`; la barra «Vai a» ha un link per categoria verso
  `/categoria/<slug>`; ogni `/categoria/<slug>` mostra il nome giusto; id unici di servizi e FAQ; nessun servizio parla
  di drone; domande senza risposta segnate provvisorie; Contatti senza dati non mostra «Informazioni», «Orari» né social
  (con `siteConfig` finto, così il test resta valido quando arriveranno i dati veri) e ha un'opzione per servizio.
- `npx vitest run`: **6 file, 170 test, tutti verdi** (32 nuovi; gli altri sono di `App.test.tsx` e di un file di test
  di TASK-004, in lavorazione in parallelo). Rilanciato a fine lavoro, con altri test aggiunti dalle sessioni
  parallele: **13 file, 211 test, tutti verdi**.
- `npm run lint`: nessun errore né avviso.
- `npm run build`: riuscita; resta l'avviso già noto sul bundle da 734 kB (TASK-027).
- **Browser** (`npm run dev` su 5180): `/contatti` senza dati di esempio e senza errori in console; `/studio` con
  «Videomaking» e senza «dronisti»; barra «Vai a» con due link (Matrimoni, Feste ed Eventi); `/categoria/feste-ed-eventi`
  con il titolo giusto; `/categoria/video-drone` mostra lo slug grezzo, come ogni slug sconosciuto.

## Lavoro in parallelo nella stessa cartella

Mentre lavoravo, altre due sessioni scrivevano nella stessa cartella: TASK-004 (`package.json`, `package-lock.json`,
`src/main.tsx`, `src/styles/index.css`, `src/styles/tokens.css`, `src/styles/fonts.css`, `src/lib/`) e TASK-006
(`docs/ASSETS.md`, `src/assets/web/*`). Non ho toccato i loro file e **non ho fatto commit**: avrebbe preso anche il loro
lavoro a metà. Test, lint e build qui sopra sono stati eseguiti con le loro modifiche presenti.

## Cosa resta

- **Chiedere a Michele** i campi della tabella in `docs/PAGES_AUDIT.md` («Campi vuoti in `src/content`»).
- **Allineare alla decisione sul drone**: TASK-013 (due collezioni invece di tre, e il suo test), TASK-023 (il test su
  `?servizio=video`), `docs/design-system.md` e `references/design-targets/robertopanciatici.md` (riga 12),
  `docs/ASSETS.md` (TASK-006), `.aicos/plan.json`, `src/dev/Specimen.tsx`.
- **Copertine**: quando TASK-006 chiude, `home-collezione-matrimoni.jpg` e `home-collezione-feste.jpg` diventano le
  `cover` di `categories.ts`.
- **404** per `/categoria/<slug sconosciuto>` (TASK-011, TASK-017).
- **Categoria «Servizi Corporate»** offerta dalla dashboard admin ma senza pagina: decidere con l'operatore (TASK-010).

## Chiusura (4 dicembre 2026)

- L'operatore ha chiuso la task in AI Company OS dopo la review.
- Allineati alla decisione sul drone: `tasks/TASK-013.md` (collezioni da `categories.ts` e test), `tasks/TASK-023.md`
  (`?servizio=video` preseleziona «Videomaking»), le stesse voci in `.aicos/plan.json`, la riga 12 di
  `docs/design-system.md` e di `references/design-targets/robertopanciatici.md`.
- Commit dei soli file di TASK-005. In `Projects.tsx` entrano solo le due modifiche di questa task (import di
  `categories` e tolto l'elenco locale): il resto del file è lavoro di TASK-004, ancora aperta, e resta fuori dal commit,
  come `docs/design-system.md`, che ha modifiche di TASK-004 non ancora committate.
- Restano aperti: `docs/ASSETS.md` (riga «collezione Video & Drone», di TASK-006) e `src/dev/Specimen.tsx`.
