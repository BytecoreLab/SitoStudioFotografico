# Esito — TASK-002 · Vitest e Testing Library con un test di fumo per route

> Agente: Claude Code (CLI) · 2026-11-29 · Stato: DONE — chiusa dall'operatore il 2026-11-29 dopo la review

## Cosa è stato fatto

- **Vitest con jsdom**: `npm run test` esegue `vitest run` (una volta e poi esce, come in CI);
  `npm run test:watch` lo tiene acceso e rilancia i test a ogni salvataggio.
- **Configurazione** nel blocco `test` di `vite.config.ts`: ambiente `jsdom`, setup `src/test/setup.ts`,
  test cercati solo in `src/**/*.test.{ts,tsx}` (i test di Playwright dell'ultima fase non verranno presi da Vitest),
  `clearMocks: true` (ogni test parte con i contatori dei mock a zero).
- **Setup comune** (`src/test/setup.ts`): matcher di jest-dom; `vi.mock` che sostituisce
  `src/services/supabaseClient` con il client finto; `fetch` bloccato in tutti i test (se un test lo usa, diventa rosso);
  browser finto completato con `matchMedia`, `IntersectionObserver`, `scrollTo` e `document.elementsFromPoint`;
  `cleanup()` dopo ogni test.
- **Mock di Supabase** (`src/test/supabaseMock.ts`): dati finti per `projects` (2 racconti) e `profiles`
  (un admin e un ospite); query `from().select().eq().order().single()` che filtrano e ordinano davvero i dati finti;
  `auth.getSession` (nessun utente collegato), `auth.onAuthStateChange`, `auth.signOut`.
- **Helper** `renderWithRouter(ui, { route })` (`src/test/render.tsx`): disegna dentro un `MemoryRouter`
  che parte da `route` e restituisce il risultato di `render` di Testing Library (contratto della task).
- **Test** (`src/App.test.tsx`, 8 test):
  - 6 test di fumo: `/`, `/progetti`, `/studio`, `/about`, `/contatti`, `/party` si montano dentro `<App />`
    e mostrano **un solo h1 con il titolo atteso** di quella pagina;
  - il modulo `supabaseClient` che ricevono le pagine è proprio il client finto;
  - `/progetti` mostra i due racconti finti del mock e ha chiesto la tabella `projects`.

## Decisioni prese

| Decisione | Perché |
|---|---|
| Mock in `src/test/supabaseMock.ts`, agganciato con `vi.mock` in `setup.ts` | Un solo punto da cui i test leggono dati (criterio di completamento); vale per tutti i file di test senza ripeterlo. |
| `fetch` bloccato e controllato in `afterEach` | Rende verificabile «nessun test fa chiamate di rete»: provato togliendo `vi.mock`, il test di `/progetti` diventa rosso con «Un test ha provato a usare la rete». |
| Il test di fumo controlla il **nome** dell'h1, non solo che ce ne sia uno | Con una route scambiata (`/studio` → About) un test «c'è un h1» resterebbe verde; questo diventa rosso (provato). |
| Mock in più rispetto alla task: `document.elementsFromPoint` | La Navbar lo chiama a ogni pagina e jsdom non ce l'ha: senza, cadono tutte e 6 le route (provato). |
| `ResizeObserver` **non** simulato | Framer Motion controlla da solo se esiste (`typeof ResizeObserver === "undefined"`): non serve. |
| `@testing-library/dom` installato esplicitamente | È una peer dependency di `@testing-library/react` 16: dichiararla evita sorprese a ogni `npm ci`. |
| `cleanup()` chiamato a mano | Senza `globals: true` Testing Library non trova un `afterEach` globale e non pulisce da sola. Si è scelto di importare `describe/it/expect` da `vitest` invece dei globali, così i tipi sono espliciti. |
| Il mock non cambia i dati e non simula scritture né Storage | Nessuna route pubblica scrive; ogni test parte dagli stessi dati. Si estende quando arrivano i test di Login e Admin. |

## File toccati

| File | Che cosa |
|---|---|
| `package.json` | script `test` e `test:watch`; devDependencies `vitest` 5.1.2, `jsdom` 31.0.1, `@testing-library/react` 16.3.3, `@testing-library/dom` 10.4.2, `@testing-library/jest-dom` 8.0.0, `@testing-library/user-event` 14.6.13 |
| `package-lock.json` | aggiornato da `npm i -D` |
| `vite.config.ts` | `/// <reference types="vitest/config" />` e blocco `test` |
| `src/test/setup.ts` | nuovo |
| `src/test/supabaseMock.ts` | nuovo |
| `src/test/render.tsx` | nuovo |
| `src/App.test.tsx` | nuovo |
| `lessons/TASK-002.lezione.md` | nuovo: lezione di ripasso |
| `tasks/TASK-002.md`, `tasks/TASK-002.diario.md`, `tasks/TASK-002.esito.md` | esito, note e diario |

Nessun file dell'applicazione (`src/pages`, `src/components`, `src/services`) è stato modificato.

## Test eseguiti

- `npm run test` → **8 passati su 8** (`Test Files 1 passed`, `Tests 8 passed`). Il primo giro, a freddo,
  ha impiegato 55 s (quasi tutto per preparare jsdom); i successivi circa 6 s.
- `npm run lint` → nessun errore, nessun avviso.
- `npm run build` (`tsc -b` controlla anche i file di test) → riuscita; resta solo l'avviso già noto del bundle
  JS oltre i 500 kB.
- **Prove al contrario** (modifica temporanea, poi ripristinata e ricontrollata):
  - senza `vi.mock` → 3 test rossi: il blocco della rete scatta su `/progetti`, il client non è quello finto,
    i racconti finti non compaiono;
  - `/studio` che mostra About → rosso solo il test di `/studio`;
  - senza `IntersectionObserver` finto → 5 rossi (`ReferenceError: IntersectionObserver is not defined`);
  - senza `elementsFromPoint` finto → rosse tutte e 6 le route.
- `npm audit`: 21 vulnerabilità, **le stesse già presenti prima** (controllato sul lockfile del commit `7c7b6c8`);
  nessuna arriva dai pacchetti di test.

## Cosa resta

- La CI (`.github/workflows/ci.yml`) esegue già `npm run test --if-present`: da ora il passo gira davvero.
  Il commento nel workflow («finché non c'è, il passo non fa nulla») è superato; `--if-present` si può togliere.
  Non toccato: fuori scope.
- Alla chiusura le modifiche sono state committate su `feature/aggiornamento-pagine` (solo i file di TASK-002). Durante la task
  la sessione di TASK-001, al lavoro in parallelo nella stessa cartella, ha creato il branch
  `feature/aggiornamento-pagine` e ci ha committato i suoi file (`d060e83`): le modifiche di TASK-002 sono rimaste
  non committate e ora stanno su quel branch.
- **Attenzione al commit**: durante il lavoro sono comparsi `src/dev/` (`Specimen.tsx`, `specimen.css`),
  `scripts/verifica-specimen.mjs` e una modifica a `src/App.tsx` (route `/__specimen`, solo in sviluppo): sono di
  TASK-003, non di TASK-002. I test di TASK-002 restano verdi anche con quella modifica (8/8, rilanciati alla fine).
  I file di questa task sono solo quelli elencati sopra.
- Debiti e osservazioni sono nella sezione *Note* di [`TASK-002.md`](TASK-002.md).
