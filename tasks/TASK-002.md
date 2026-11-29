# TASK-002 — Installa Vitest e Testing Library con un test di fumo per route

> Progetto: SitoStudioFotografico · Fase 1 — Fondamenta e direzione visiva · Stato: DONE · Priorità: HIGH
> Agente principale: LFM Test Engineer (Test Engineer)

## Obiettivo

npm run test esegue Vitest con jsdom e Testing Library; un helper rende una pagina dentro un router di memoria; un test di fumo verifica che ogni route pubblica si monti e mostri un titolo.

## Perché esiste

Il progetto non ha test: le task successive ne richiedono, e un test per route protegge le pagine durante il refactor.

## Scope

Include: vitest, jsdom, @testing-library/react, @testing-library/jest-dom, @testing-library/user-event; script test; setup con i mock di matchMedia, IntersectionObserver e scrollTo usati da Framer Motion; mock del client Supabase; helper renderWithRouter; test di fumo delle route pubbliche. Esclude Playwright, previsto nell'ultima fase.

## Come implementarla

1) npm i -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event. 2) Configura test in vite.config.ts (environment jsdom, setupFiles) e lo script test. 3) src/test/setup.ts con jest-dom e i mock del browser. 4) Mock di src/services/supabaseClient con dati finti per projects e profiles. 5) src/test/render.tsx con renderWithRouter(ui, { route }). 6) src/App.test.tsx: /, /progetti, /studio, /about, /contatti e /party si montano e mostrano un heading.

## Software e tool necessari

- claude-code
- powershell

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_1.md`
- package.json
- vite.config.ts
- tsconfig.app.json
- src/services/supabaseClient.ts
- src/test/setup.ts
- src/test/render.tsx
- src/App.test.tsx

## Cartelle rilevanti

- src/test/

## Contratti, API, schema interessati

- renderWithRouter(ui, { route }) restituisce il risultato di render di Testing Library dentro MemoryRouter

## Grafi rilevanti

—

## Test richiesti

- npm run test passa con il test di fumo delle route pubbliche
- Nessun test fa chiamate di rete a Supabase

## Debiti collegati

—

## Criteri di completamento

- npm run test verde
- Il mock di Supabase è l'unico punto da cui i test leggono dati

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-002-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-002 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-002-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

Vitest 5 con jsdom e Testing Library installati: `npm run test` esegue 8 test verdi (6 test di fumo delle route
pubbliche, ciascuno con il suo h1 atteso, e 2 test che provano che i dati arrivano solo dal mock di Supabase).
Setup con jest-dom, mock di Supabase via `vi.mock`, `fetch` bloccato, `matchMedia`, `IntersectionObserver`,
`scrollTo` e `elementsFromPoint` finti; helper `renderWithRouter(ui, { route })`. Lint e build passano.
Committato sul branch feature/aggiornamento-pagine alla chiusura. Lezione di ripasso in `lessons/TASK-002.lezione.md`.
Esito completo: [TASK-002.esito.md](TASK-002.esito.md).

**Chiusa dall'operatore il 2026-11-29** dopo la review (registrata anche in AI Company OS).

## Note

- 2026-11-29 — Aggiunto il mock di `document.elementsFromPoint`, non previsto dalla task: la Navbar lo chiama
  a ogni pagina e jsdom non ce l'ha (senza, falliscono tutte le route). `ResizeObserver` non serve.
- La CI esegue già `npm run test --if-present`: ora il passo gira davvero. Il commento in
  `.github/workflows/ci.yml` («finché non c'è, il passo non fa nulla») è superato e `--if-present` si può togliere.
  Non toccato perché fuori scope.
- Il mock di Supabase copre solo letture (`select`, `eq`, `order`, `single`) e `auth.getSession`,
  `onAuthStateChange`, `signOut`. Scritture (`insert`, `update`, `delete`), Storage e `signInWithPassword` vanno
  aggiunti quando arrivano i test di Login e Admin.
- Il blocco della rete copre `fetch` (quello che usa Supabase), non `XMLHttpRequest` né `WebSocket`.
- L'`IntersectionObserver` finto non segnala mai «in vista»: gli elementi con `whileInView` restano allo stato
  iniziale (spesso `opacity: 0`). `toBeInTheDocument` funziona; `toBeVisible` su quegli elementi fallirebbe.
- I titoli attesi in `src/App.test.tsx` sono quelli di oggi: quando TASK-004/005 cambiano i titoli delle pagine,
  va aggiornata la lista `publicRoutes`.
- `npm audit` segnala 21 vulnerabilità, già presenti prima di questa task (dirette: `vite`, `react-router-dom`,
  `typescript-eslint`): da valutare in una task a parte.
- Altre sessioni lavoravano in parallelo nella stessa cartella: TASK-001 ha creato il branch
  `feature/aggiornamento-pagine` e committato i suoi file (`d060e83`); `src/dev/`, `scripts/verifica-specimen.mjs`
  e la modifica a `src/App.tsx` sono di TASK-003, non di TASK-002.
  Nel commit di TASK-002 vanno solo i file elencati nell'esito.

