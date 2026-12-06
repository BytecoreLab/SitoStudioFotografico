# Esito — TASK-009 · Estendi i dati dei progetti su Supabase con una migrazione

> Agente: Claude Database Engineer (Claude Code) · 4 dicembre 2026 · **Chiusa dall'operatore il 6 dicembre 2026** (vedi «Chiusura» in fondo)
> Lezione di ripasso: [lessons/TASK-009.lezione.md](../lessons/TASK-009.lezione.md)

## In breve

Migrazione additiva scritta e verificata nei test, servizio tipizzato `src/services/projects.ts` adottato da
Portfolio, storia e categoria, schema documentato, ADR-003 scritto. **La migrazione non è applicata al database
vero**: da qui non ci sono le credenziali per farlo (vedi *Cosa resta*, punto 1). Finché non è applicata, il
Portfolio in `npm run dev` resta vuoto, perché il servizio ordina per `sort_order`.

## Che cosa è stato fatto

1. **Schema attuale letto** in sola lettura dall'API REST con la chiave anon (nessuna CLI Supabase né `psql` sul PC,
   nessuna chiave di servizio): `projects` ha 7 colonne e 2 righe; `profiles` non è leggibile da anon (RLS attiva);
   il bucket `progetti` è pubblico. Nessuna scrittura tentata sul database. Documentato in `supabase/SCHEMA.md`,
   con le parti non leggibili da anon (tipi esatti, policy di scrittura) segnate *da verificare*.
2. **Migrazione** `supabase/migrations/20261204120000_projects_extended_fields.sql`: `location text`, `event_date
   date`, `intro text`, `credits jsonb not null default '[]'`, `featured boolean not null default false`,
   `sort_order integer not null default 0`; vincolo `ck_projects_credits_is_array`; indice
   `idx_projects_featured_sort_order (featured, sort_order)`; commenti sulle colonne; tutto in una transazione.
   Solo aggiunte: nessun drop, rename o cambio di tipo.
3. **Query di verifica** `supabase/checks/…check.sql` (solo letture): colonne, conteggio righe e default,
   vincolo e indice, elenco delle policy di `projects`, `profiles` e `storage.objects`.
4. **Policy**: le policy RLS filtrano righe, non colonne, quindi quelle esistenti coprono le colonne nuove; nessuna
   policy da cambiare. La lettura pubblica di `projects` è verificata; le policy di scrittura vanno lette con il
   blocco 4 delle query (anon non le vede).
5. **Servizio** `src/services/projects.ts`: tipi `Project` e `Credit`, `toProject()` che normalizza i vuoti,
   `getProjects`, `getProject`, `getFeatured`, `getLatest`, `getByCategory`, `getSiblings`. Ordine del sito:
   `sort_order` crescente, poi `created_at` decrescente (con tutti a 0 è l'ordine di oggi).
6. **Pagine**: `Projects.tsx`, `SingleProject.tsx` e `CategoryView.tsx` non importano più `supabaseClient`; aspetto
   invariato. In `CategoryView` lo stato «sta caricando» ora si ricava dal risultato (la regola
   `react-hooks/set-state-in-effect` vietava `setLoading(true)` nell'effetto) e le risposte arrivate tardi dopo un
   cambio di categoria vengono ignorate.
7. **Mock dei test** `src/test/supabaseMock.ts`: `order` a più chiavi (come SQL, con i vuoti in fondo), `limit`,
   `maybeSingle`; i numeri si confrontano come numeri; un terzo progetto finto e i campi nuovi sul primo.
8. **ADR-003** `docs/adr/ADR-003-dati-dei-progetti.md` (stato PROPOSTO).

## Decisioni prese (in autonomia, da confermare nella review)

- **`credits` in JSONB e non in una tabella**: pochi elementi, sempre letti e scritti col progetto, mai cercati da
  soli. Il database garantisce che sia un array; la forma `{ role, name }` la controlla il codice. ADR-003 §2.
- **`getProject` usa `maybeSingle()`**: «non trovato» è `null`, non un errore.
- **Gli errori di Supabase diventano `Error` lanciati** dal servizio; le pagine li registrano in console e mostrano
  il messaggio vuoto di prima.
- **`gallery_urls` sempre array** (`[]` se vuoto) invece di facoltativo come nel contratto della task: più semplice
  per le pagine e compatibile con chi lo trattava come facoltativo.
- **`getSiblings` legge l'elenco intero** (poche decine di righe) invece di due query con confronti a due chiavi.
- **Niente commit**: nella stessa cartella stanno lavorando in parallelo le sessioni di TASK-007, TASK-010 e
  TASK-011, che hanno modificato gli stessi file (`Projects.tsx`, `CategoryView.tsx`, `SingleProject.tsx`,
  `projects.ts`). Un commit di questa task trascinerebbe lavoro loro a metà: il commit lo fa l'operatore dopo la
  review, separando i file per task.
- **Coordinamento con TASK-010**: concordato con quella sessione che le scritture (`createProject`,
  `updateProject`) le aggiunge lei in fondo a `projects.ts`, e che `AdminDashboard.tsx` lo tocca solo lei.

## File toccati

| File | |
|---|---|
| `supabase/migrations/20261204120000_projects_extended_fields.sql` | nuovo |
| `supabase/checks/20261204120000_projects_extended_fields.check.sql` | nuovo |
| `supabase/SCHEMA.md` | nuovo |
| `src/services/projects.ts` | nuovo (poi esteso da TASK-010 con le scritture) |
| `src/services/projects.test.ts` | nuovo |
| `src/test/supabaseMock.ts` | modifica |
| `src/pages/Projects.tsx`, `src/pages/SingleProject.tsx`, `src/pages/CategoryView.tsx` | modifica (poi toccati anche da TASK-011 per Seo e 404) |
| `docs/adr/ADR-003-dati-dei-progetti.md` | nuovo |
| `lessons/TASK-009.lezione.md` | nuovo |
| `tasks/TASK-009.md`, `tasks/TASK-009.diario.md`, `tasks/TASK-009.esito.md` | aggiornati / nuovo |

## Test

- `npx vitest run src/services` → **10 test verdi**, fra cui i due richiesti: `getFeatured` filtra
  `featured = true` e ordina per `sort_order`; un progetto senza `location` né `credits` viene mappato con valori
  vuoti senza errori. In più: righe con colonne nuove a `null`, crediti malformati, ordine di `getProjects`,
  `getProject` con id inesistente, `getLatest`, `getByCategory`, `getSiblings`, errore di Supabase → `Error`.
- `npx vitest run` (suite completa) → **18 file, 255 test verdi**, compreso il test di fumo di `/progetti`. Una
  prima esecuzione aveva 2 timeout (oltre 5 s) per il carico delle altre sessioni in parallelo; rilanciati
  isolati e poi in blocco sono verdi.
- `npx tsc -b` → nessun errore nei file di questa task. Al momento del controllo c'erano errori in
  `AdminDashboard.tsx` (TASK-010 a metà) e `Navbar.test.tsx` (TASK-007), non di questa task.
- `npx eslint` sui file toccati → pulito.
- **Non eseguito**: la migrazione sul database vero (vedi sotto).

## Aggiornamento del 6 dicembre 2026

L'operatore ha applicato la migrazione dal SQL Editor. Verifica in sola lettura con la chiave anon: le colonne nuove
esistono; le 2 righe ci sono ancora con `credits = []`, `featured = false`, `sort_order = 0`, `location`/`event_date`/`intro`
a `null`; le query di `getProjects` (ordine `sort_order`, `created_at`) e di `getFeatured` rispondono senza errori.
Vincolo `ck_projects_credits_is_array` e indice non sono visibili con la chiave anon (blocco 3 del check).
Il punto 1 qui sotto è fatto.

## Cosa resta

1. ~~**Applicare la migrazione**~~ fatto il 6 dicembre 2026. (operatore): SQL Editor di Supabase → blocchi 1–2 del file di check → incolla la
   migrazione → Run → rilancia il check (atteso: 2 righe, `credits = []`, `featured = false`, `sort_order = 0`) →
   `npm run dev` e controlla `/progetti`. Passi in `supabase/SCHEMA.md`, *Come si applica*. Fino ad allora il
   criterio «Migrazione applicata» non è soddisfatto.
2. **Riportare in `SCHEMA.md`** il risultato del blocco 4 (policy) e dei tipi esatti, togliendo i *da verificare*.
3. ~~**Commit**~~ fatto il 6 dicembre 2026, con le sole parti di questa task (le scritture di TASK-010 in
   `projects.ts` e `Seo`/`NotFound` di TASK-011 nelle pagine restano ai commit di quelle task), e push.
4. ~~**Approvare ADR-003**~~ approvato dall'operatore il 6 dicembre 2026.
5. Debito: manca la migrazione di base che ricrea `projects`, `profiles`, bucket e policy da zero.
6. `AdminDashboard.tsx` legge ancora `projects` direttamente: passa al servizio in TASK-010 (concordato).

## Chiusura

L'operatore ha fatto la review e ha chiuso la task il 6 dicembre 2026, anche in AI Company OS. Commit della fase 2 su `feature/aggiornamento-pagine`, pubblicato su GitHub e GitLab; suite completa verde (329 test), lint, tsc e build puliti. Commit `a781097` del 6 dicembre 2026; migrazione applicata e verificata lo stesso giorno, ADR-003 approvato. I punti 2 e 5 di «Cosa resta» restano come debito.
