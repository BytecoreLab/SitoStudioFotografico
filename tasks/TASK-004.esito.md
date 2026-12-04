# Esito di TASK-004 — Token, tipografia e componenti editoriali condivisi

> Eseguita da Claude Code (desktop) il 4 dicembre 2026, in autonomia: l'operatore non poteva seguire, quindi il
> codice è scritto direttamente nei file e la lezione di ripasso è in
> [`lessons/TASK-004.lezione.md`](../lessons/TASK-004.lezione.md). Diario passo per passo in `tasks/TASK-004.diario.md`
> (non tracciato da git). **Chiusa dall'operatore il 4 dicembre 2026** (vedi «Chiusura» in fondo).

## In breve

- **Token**: `src/styles/tokens.css` (palette, oro decorativo `--gold` e oro per testo `--gold-text`, font, pesi,
  scala tipografica, impianto, curva di movimento) importato da `index.css`. Due contesti di colore, `.on-dark` e
  `.on-sage`, cambiano `--gold-ink` (l'oro "giusto" per il testo su quel fondo): sulla salvia diventa antracite.
- **Font in self-hosting**: Playfair (con dimensione ottica) e Jost da Fontsource, **solo latino**, dichiarati a mano
  in `src/styles/fonts.css` e importati una volta in `main.tsx`. Nessuna richiesta a Google Fonts.
- **Movimento**: `src/lib/motion.ts` con i preset (group, fadeUp, reveal, zoom, heroCaptionGroup/Item, lineGrow,
  frameIn), la versione ridotta per "riduci animazioni" e l'hook `useMotionPresets()`.
- **Componenti** in `src/components/ui/`, ognuno con il suo CSS: DisplayHeading, Eyebrow, OutlineButton, PageHero,
  FullBleedImage, QuoteBlock, SageBand, EditorialSplit, CtaBand, PlaceholderNotice, più l'indice `index.ts`.
- **Adozione**: Home (hero, Chi Sono), PhotoStrip, IntroSplash e Portfolio (intro, racconti, invito, catalogo) usano
  token, preset e componenti; le Variants locali sono sparite.
- **Documentazione**: `docs/design-system.md` descrive token e contesti (§3), font e budget (§6), movimento (§7),
  componenti con props ed esempi (§8).

## Criteri di completamento

| Criterio | Stato | Come si verifica |
|---|---|---|
| Nessuna Variant duplicata fra Home e Projects | ✅ | `grep -n "Variants" src/pages` non trova nulla: Home, Projects e PhotoStrip importano da `src/lib/motion.ts` |
| Font serviti dal sito stesso, senza Google Fonts | ✅ | `fonts.test.ts`; in `dist/assets` solo i 3 woff2 latini, nessuna stringa `fonts.googleapis`/`gstatic`; nel browser la Home scarica solo i due file locali |
| `docs/design-system.md` descrive token, componenti ed esempi | ✅ | §3, §6, §7, §8 |

## Test

### Richiesti dalla task

| Test richiesto | Dove | Stato |
|---|---|---|
| DisplayHeading rende un solo heading del livello richiesto | `src/components/ui/DisplayHeading.test.tsx` (h1, h2, h3 con `it.each`, più `<em>`, misura ≠ livello, classi) | ✅ 6 test |
| OutlineButton: link con l'href giusto, raggiungibile da tastiera | `src/components/ui/OutlineButton.test.tsx` (href, Tab, `<button>` con Invio e Spazio, classi di tono) | ✅ 4 test |
| `--gold-text` su `--bg-primary` ≥ 4,5:1 | `src/styles/tokens.test.ts` legge i valori veri di `tokens.css` (`?raw`) e applica la formula WCAG (`src/test/contrast.ts`); controlla anche le altre 6 coppie promesse dall'ADR e che l'oro decorativo sul chiaro **non** basti | ✅ 9 test |
| QuoteBlock usa blockquote e mostra l'autore solo se presente | `src/components/ui/QuoteBlock.test.tsx` (autore presente, assente, stringa vuota; virgolette `aria-hidden`) | ✅ 5 test |
| Test di fumo di `/` e `/progetti` verdi | `src/App.test.tsx` (TASK-002), invariato | ✅ |

### Aggiunti

- `src/styles/fonts.test.ts` (5): Playfair e Jost dichiarati, ogni `url()` da `@fontsource-variable/`, solo latino,
  nessun Google Fonts in `index.html`/`fonts.css`/`main.tsx`, un solo import in `main.tsx`.
- `src/lib/motion.test.ts` (10): la versione ridotta ha gli stessi nomi e nessun `x`, `y`, `scale`, `clipPath`,
  `filter`; `getMotionPresets` sceglie la versione giusta.
- `src/components/ui/PlaceholderNotice.test.tsx` (2): visibile in sviluppo, assente nella build (`vi.stubEnv`).

### Prova di controllo

Con `--gold-text` sostituito per un attimo dall'oro decorativo `#C9A84C`, 2 test di contrasto diventano rossi; valore
ripristinato subito dopo.

### Ultimo giro completo

| Comando | Risultato |
|---|---|
| `npm run lint` | pulito |
| `npx tsc -b` | pulito |
| `npx vitest run` | 13 file, **211 test verdi** (41 sono di questa task, in 7 file) |
| `npm run build` | riuscito; resta l'avviso già esistente del bundle JS oltre i 500 kB (735,71 kB) |
| `node scripts/verifica-specimen.mjs` | OK |

### Nel browser (dev server, Chrome del pannello)

- La Home scarica solo Playfair dritto (107 kB) e Jost (26 kB) = **133 kB**; il Portfolio aggiunge il corsivo (62 kB)
  quando serve, più in basso.
- A 375 px: `scrollWidth` 375, nessun elemento che sborda; nessun errore in console.
- Focus da tastiera visibile: `#7D6218` sul chiaro, `#C9A84C` sulla foto dell'invito, antracite sulla salvia.
- Catalogo del Portfolio: eyebrow e titolo antracite sulla salvia piena (prima bianco, 2,28:1).

## Decisioni prese (da confermare in review)

**Contratti** — tutte le props del contratto ci sono, con gli stessi nomi; ho aggiunto solo props **facoltative**:

- `className` su tutti i componenti (lo spazio esterno lo decide la pagina, i componenti non hanno margini);
- `position` su FullBleedImage, `imagePosition` su PageHero, CtaBand ed EditorialSplit (il punto focale della foto);
- EditorialSplit: `imageLink` (la foto come link alla galleria, per il Portfolio), `onImageError` (il ripiego della
  copertina che Projects già aveva), `as` (`article` per i racconti);
- SageBand non aveva un contratto: `{ children, deep?, as?, id?, labelledBy?, className? }`;
- PlaceholderNotice non aveva un contratto: `{ title?, children }`, visibile solo in sviluppo.

**Colori e contesti**

- `--gold-text` `#7D6218` (5,28:1 sul chiaro), come da ADR-001; `--gold` resta per linee, cornici e testo su scuro.
- `--gold-ink` + `.on-dark`/`.on-sage`: Eyebrow `tone="gold"` e il focus dei pulsanti scelgono l'oro leggibile dal
  fondo. Eyebrow `tone` è il colore dell'**inchiostro**; QuoteBlock `tone` è il colore del **fondo** (come nel
  contratto: `light | dark | sage`).
- Pulsante della hero **bianco** (`tone="light"`) e non più d'oro: il contratto ha solo `dark | light` e l'ADR vuole
  pulsanti neutri.
- PageHero senza foto: fondo salvia chiara con testo antracite.

**Tipografia**

- DisplayHeading `statement` usa `--fs-display` (titoli maiuscoli di una o due parole); il nome di Chi Sono usa
  `section`.
- Tolta la spaziatura negativa dei titoli maiuscoli: `--ls-uppercase` 0,02em (ADR: "mai spaziatura negativa").
- Font: Playfair dritto con assi peso **e** dimensione ottica (107 kB), corsivo con il solo asse del peso (62 kB,
  serve a pochi link); budget della prima schermata fissato a ≤ 150 kB. Il file LICENSE (OFL) non è copiato: i font
  restano nel pacchetto in `node_modules` e Vite li copia nella build.

**Movimento**

- Un solo zoom delle foto: 1,25 → **1,2** (Projects e PhotoStrip avevano valori diversi); le frasi di PhotoStrip usano
  `fadeUp`.
- Con "riduci animazioni": solo dissolvenze. Restano invariati la parallasse (FullBleedImage, hero a scorrimento),
  l'intro e lo zoom della hero: sono fuori dai preset e cambiarli era fuori scope (vedi Note).

**Correzioni anticipate (piccole, dentro i file già in lavorazione)**

- Il link oro «Scopri di più» di Chi Sono (1,88:1) è diventato un OutlineButton.
- Catalogo in antracite sulla salvia (anticipa una parte del contrasto di TASK-015).
- Immagini delle schede del catalogo `loading="lazy"`.
- EditorialSplit si allinea a `--container` 1200 px (prima 1150).

**Correzioni nate dal lavoro**

- `vite.config.ts`: `test.css.include` per `tokens.css` e `fonts.css`, altrimenti Vitest li legge come stringa vuota
  anche con `?raw`.
- `scripts/screenshot-pagine.mjs`: la Home è "pronta" quando le scritte della hero hanno opacità 1 (l'animazione ora
  sta sui contenitori, non sull'h1).
- FullBleedImage e PageHero: `overflow: clip` (con `hidden` come ripiego). Con `hidden` il riquadro poteva scorrere
  al focus da tastiera o con `scrollIntoView`, scoprendo una fascia di foto senza velo; verificato `scrollTop` 0.

## File toccati

### Nuovi

| File | Cosa |
|---|---|
| `src/styles/tokens.css` | token e contesti di colore |
| `src/styles/fonts.css` | tre `@font-face` latini (Playfair dritto, Playfair corsivo, Jost) |
| `src/lib/motion.ts` | preset di movimento, versione ridotta, `useMotionPresets` |
| `src/lib/cx.ts` | unisce i nomi di classe |
| `src/components/ui/*.tsx` + `*.css` | i 10 componenti |
| `src/components/ui/index.ts` | indice dei componenti |
| `src/components/ui/{DisplayHeading,OutlineButton,QuoteBlock,PlaceholderNotice}.test.tsx` | test dei componenti |
| `src/styles/tokens.test.ts`, `src/styles/fonts.test.ts`, `src/lib/motion.test.ts` | test di token, font e movimento |
| `src/test/contrast.ts` | formula WCAG e lettura dei token per i test |
| `references/screenshots/{home,portfolio}-{1440,375}-task-004.jpg` | screenshot dopo la task (file nuovi: nessun file esistente di `references/` è stato toccato) |
| `lessons/TASK-004.lezione.md` | lezione di ripasso |
| `tasks/TASK-004.esito.md` | questo file |

### Modificati

| File | Cosa |
|---|---|
| `package.json`, `package-lock.json` | `@fontsource-variable/playfair` e `@fontsource-variable/jost` ^5.3.0 |
| `src/main.tsx` | importa `fonts.css` prima di `index.css` |
| `src/styles/index.css` | importa `tokens.css`; tolti palette e `--font-main`; `body` con Jost; classi `.text-lead`, `.text-body`, `.gold-rule` |
| `vite.config.ts` | `test.css.include` |
| `src/pages/Home.tsx`, `src/styles/home.css` | hero e Chi Sono con Eyebrow, DisplayHeading, OutlineButton e preset; spazi in CSS invece che in linea |
| `src/pages/Projects.tsx`, `src/styles/portfolio.css` | intro, racconti (EditorialSplit), invito (CtaBand), catalogo (SageBand); CSS ridotto a ciò che è solo del Portfolio. L'import `categories` di TASK-005 è conservato |
| `src/components/PhotoStrip.tsx`, `src/styles/photo-strip.css` | preset condivisi e token |
| `src/components/IntroSplash.tsx` | usa `EASE_OUT` |
| `scripts/screenshot-pagine.mjs` | nuova condizione "pronta" della Home |
| `docs/design-system.md` | §3 riscritto, nuovi §6–§8, il vecchio §6 diventa §9 |
| `tasks/TASK-004.md` | sezioni Esito e Note |

## Reference seguite e scostamenti

- **ADR-001** (direzione visiva): palette, oro per testo, coppia di font B, pesi, regole di contrasto e "pulsanti
  neutri" applicati alla lettera. Scostamento: nessuno nei valori; la regola "solo antracite sulla salvia" è resa
  automatica da `.on-sage` invece che lasciata alle pagine.
- **`docs/design-system.md` §1–§2** (misure dal riferimento): la scala `--fs-*` riprende i valori misurati (100 px
  hero a 1440, 56 px titolo di sezione…).
- **`references/design-targets/robertopanciatici.md`**: i blocchi ricorrenti (citazione con virgolette grandi, fascia
  salvia, foto a tutto schermo con parallasse, split invertibile, invito su foto) sono i 10 componenti. Le sezioni
  nuove delle pagine non sono costruite (fuori scope).
- **Screenshot di riferimento** (`references/screenshots/{home,portfolio}-{1440,375}.jpg`) confrontati con i nuovi
  `*-task-004.jpg`. Differenze, tutte volute:
  - font Playfair/Jost al posto di Georgia e del sans di sistema; titoli più sottili;
  - pulsante della hero bianco invece che d'oro;
  - «Scopri di più» di Chi Sono: pulsante a contorno invece del link oro;
  - catalogo del Portfolio: testo antracite e titolo maiuscolo con spaziatura positiva;
  - a 375 px il titolo della hero va su 3 righe: Playfair è più largo di Georgia a parità di misura;
  - nel link «Vai a» del Portfolio manca «Video & Drone»: viene da TASK-005 (contenuti), non da questa task.
  - Intro, hero a scorrimento, palette e logo invariati, come chiede l'obiettivo.

## Cosa resta (fuori scope, annotato nelle Note della task)

- Navbar con l'oro ancora scritto in linea → TASK-007.
- Georgia ancora scritto in linea in About, Studio, Contact, CategoryView e StickyScrollSection: queste pagine restano
  come prima finché le loro task non adottano token e componenti.
- La pagina di prova `/__specimen` (TASK-003) non serve più: si può cancellare, con `scripts/verifica-specimen.mjs`.
- Bundle JS oltre i 500 kB: serve il caricamento delle pagine a pezzi (`React.lazy`), da pianificare.
- I titoli con `<br />` hanno un nome accessibile senza spazio («insiemeil vostro giorno»): servirebbe uno spazio
  prima del `<br />` o un a capo via CSS; da decidere insieme alle pagine.
- Nessuna regolazione delle metriche del font di ripiego (`size-adjust`): durante lo scambio Georgia → Playfair il
  testo può spostarsi di poco.
- Parallasse, intro e zoom della hero non rispettano ancora "riduci animazioni".
- La variante a coppie verticali della hero → TASK-012.
- La cartella `.vitest/` (cache) non è tracciata né ignorata: conviene aggiungerla a `.gitignore`.

## Chiusura

L'operatore ha fatto la review e ha chiuso la task il 4 dicembre 2026, anche in AI Company OS. Commit `0769554`
su `feature/aggiornamento-pagine`, pubblicato su GitHub e GitLab. L'ADR-001 registra l'attuazione dei font (peso
misurato, budget rispettato senza tagli statici). I punti di «Cosa resta» passano alle task indicate (TASK-007,
TASK-012, TASK-015) o restano nelle Note di [TASK-004.md](TASK-004.md) per la pianificazione.
