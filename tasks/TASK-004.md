# TASK-004 — Costruisci token, tipografia e componenti editoriali condivisi

> Progetto: SitoStudioFotografico · Fase 1 — Fondamenta e direzione visiva · Stato: DONE · Priorità: HIGH
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

Token, font in self-hosting, preset di animazione e i componenti editoriali del riferimento esistono una volta sola; Home e Portfolio li adottano mantenendo intro, hero a scorrimento, palette e logo.

## Perché esiste

Oggi oro, eyebrow, titoli Georgia, linee e pulsanti sono riscritti in linea in ogni pagina e le Variants sono copiate fra Home e Projects; le pagine nuove del riferimento richiedono blocchi ricorrenti (citazioni, fasce salvia, foto a tutto schermo, split editoriali).

## Scope

Include: src/styles/tokens.css secondo l'ADR-001; installazione dei font scelti con Fontsource; src/lib/motion.ts; i componenti DisplayHeading (con parole accentate a peso maggiore), Eyebrow, OutlineButton (link o button), PageHero, FullBleedImage (con parallasse leggera e testo sovrapposto), QuoteBlock (virgolette grandi e firma), SageBand, EditorialSplit (testo e foto a due colonne, invertibile), CtaBand e PlaceholderNotice; adozione in Home e Projects; aggiornamento di docs/design-system.md. Esclude le sezioni nuove delle pagine.

## Come implementarla

1) tokens.css importato da index.css con palette, oro e oro per testo, font e scala tipografica. 2) npm i dei pacchetti Fontsource scelti, importati una volta in main.tsx. 3) Variants comuni in src/lib/motion.ts, con varianti ridotte per prefers-reduced-motion. 4) Componenti in src/components/ui con props tipizzate e CSS dedicato. 5) Sostituisci in Home e Projects gli stili in linea equivalenti. 6) Confronta con gli screenshot di riferimento e annota le differenze volute.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_1.md`
- docs/adr/ADR-001-direzione-visiva.md
- docs/design-system.md
- references/design-targets/robertopanciatici.md
- src/styles/index.css
- src/styles/tokens.css
- src/main.tsx
- src/lib/motion.ts
- src/components/ui/*.tsx
- src/pages/Home.tsx
- src/pages/Projects.tsx

## Cartelle rilevanti

- src/components/ui/
- src/lib/
- src/styles/

## Contratti, API, schema interessati

- DisplayHeading: { level: 1 | 2 | 3, size: 'hero' | 'section' | 'statement', children, uppercase?, align? }; le parole accentate passano come <em>
- Eyebrow: { children, tone?: 'dark' | 'light' | 'gold' }
- OutlineButton: { to? | onClick?, children, tone?: 'dark' | 'light' }
- FullBleedImage: { image, alt, height?, overlay?: ReactNode, grayscale? }
- QuoteBlock: { quote, author?, tone?: 'light' | 'dark' | 'sage' }
- EditorialSplit: { image, alt, reverse?, children }
- PageHero: { eyebrow?, title, subtitle?, image?, imageAlt?, height?: 'full' | 'half' }
- CtaBand: { eyebrow?, title, linkTo, linkLabel, image }

## Grafi rilevanti

—

## Test richiesti

- DisplayHeading rende un solo heading del livello richiesto
- OutlineButton rende un link con l'href giusto ed è raggiungibile da tastiera
- Un test verifica che --gold-text su --bg-primary abbia contrasto ≥ 4,5:1
- QuoteBlock usa blockquote e mostra l'autore solo se presente
- Il test di fumo di / e /progetti resta verde

## Debiti collegati

—

## Criteri di completamento

- Nessuna Variant duplicata fra Home e Projects
- I font vengono serviti dal sito stesso, senza richieste a Google Fonts
- docs/design-system.md descrive token, componenti ed esempi d'uso

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-004-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-004 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-004-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

Token (`tokens.css`, con i contesti `.on-dark`/`.on-sage`), font Playfair e Jost in self-hosting (solo latino, 133 kB
nella prima schermata), preset di movimento con versione ridotta (`src/lib/motion.ts`) e i 10 componenti di
`src/components/ui/` sono pronti; Home e Portfolio li usano e non hanno più Variants proprie. `docs/design-system.md`
§3, §6–§8 li descrive con esempi. Lint, tsc, build e 211 test verdi (41 di questa task). **Chiusa dall'operatore il 4 dicembre 2026**, anche in AI Company OS. Esito completo: [TASK-004.esito.md](TASK-004.esito.md) · lezione di ripasso:
[lessons/TASK-004.lezione.md](../lessons/TASK-004.lezione.md).

## Note

**Decisioni da confermare in review** (dettagli nell'esito)

- Props facoltative aggiunte ai contratti: `className` ovunque; `position`/`imagePosition` per il punto focale;
  `imageLink`, `onImageError` e `as` su EditorialSplit. SageBand e PlaceholderNotice non avevano contratto.
- Eyebrow `tone` = colore dell'inchiostro; QuoteBlock `tone` = colore del fondo.
- Pulsante della hero bianco invece che d'oro (contratto `dark | light`, ADR "pulsanti neutri").
- «Scopri di più» di Chi Sono da link oro (1,88:1) a OutlineButton; catalogo del Portfolio in antracite sulla salvia.
- Zoom delle foto unificato a 1,2; `--container` 1200 px anche per EditorialSplit.
- Budget font ≤ 150 kB in prima schermata; corsivo di Playfair solo con l'asse del peso.

**Notato e non fatto (fuori scope)**

- Navbar con l'oro scritto in linea → TASK-007.
- Georgia ancora in linea in About, Studio, Contact, CategoryView, StickyScrollSection.
- `/__specimen` e `scripts/verifica-specimen.mjs` (TASK-003) si possono cancellare.
- Bundle JS 735 kB (> 500): servono le pagine caricate a pezzi (`React.lazy`).
- Titoli con `<br />`: il nome accessibile unisce le parole («insiemeil»).
- Nessun `size-adjust` sul font di ripiego: piccolo spostamento del testo allo scambio Georgia → Playfair.
- Parallasse, intro e zoom della hero non seguono ancora "riduci animazioni".
- Variante a coppie verticali della hero → TASK-012.
- `.vitest/` non tracciata né ignorata: aggiungerla a `.gitignore`.

