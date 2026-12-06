# ADR-003 — Dati dei progetti: colonne nuove con una migrazione additiva e un servizio unico

- **Stato**: APPROVATO dall'operatore il 6 dicembre 2026
- **Data**: 4 dicembre 2026
- **Task**: [TASK-009](../../tasks/TASK-009.md) · **Fase**: [PHASE 2](../phases/PHASE_2.md)
- **File**: [migrazione](../../supabase/migrations/20261204120000_projects_extended_fields.sql),
  [schema](../../supabase/SCHEMA.md), [`src/services/projects.ts`](../../src/services/projects.ts)

## Contesto

Il riferimento mostra per ogni storia il luogo, la data, un'introduzione, i crediti dei fornitori, e in Home una
selezione di lavori in evidenza in un ordine scelto. La tabella `projects` ha solo titolo, categoria, copertina,
descrizione e galleria. Oggi i crediti finiscono scritti a mano nella descrizione («Venue: @tenutapegaso»).

Tre pagine (Portfolio, storia, categoria) interrogavano Supabase ognuna per conto suo, con tre interfacce
`Project` diverse e incomplete. Le pagine nuove (Home, storie con «precedente / successiva») avrebbero
moltiplicato le query copiate.

I due progetti già pubblicati non hanno nessuno dei dati nuovi, e il sito e la dashboard sono in uso: la modifica
non deve rompere niente.

## Decisione

### 1. Sei colonne nuove, con una migrazione additiva

| Colonna | Tipo | Perché così |
|---|---|---|
| `location` | text, facoltativa | un luogo è testo libero («Tenuta Pegaso, Caserta»): una tabella dei luoghi sarebbe prematura |
| `event_date` | date, facoltativa | il giorno dell'evento, senza ora né fuso; diverso da `created_at`, che è il caricamento |
| `intro` | text, facoltativa | il testo lungo della storia; `description` resta il riassunto |
| `credits` | jsonb, not null, default `'[]'` | vedi punto 2 |
| `featured` | boolean, not null, default `false` | un progetto o è in evidenza o non lo è: niente terzo stato `null` |
| `sort_order` | integer, not null, default `0` | ordine crescente; tutti a 0 = conta la data, come oggi |

I default sono valori veri del dominio («nessun credito», «non in evidenza», «nessun ordine speciale»), non
segnaposto per far passare la migrazione. Le colonne facoltative restano `null`: un luogo inventato sarebbe un
dato falso.

Indice `idx_projects_featured_sort_order (featured, sort_order)` per la query di `getFeatured()`. Con poche decine
di righe PostgreSQL potrebbe ancora preferire la scansione: l'indice è chiesto dalla task e costa poco, ma non
se ne aggiungono altri senza una misura.

La migrazione aggiunge e basta: niente `drop`, niente `rename`, niente cambi di tipo. Le policy RLS filtrano righe,
non colonne, quindi quelle esistenti coprono anche le colonne nuove (dettagli in `supabase/SCHEMA.md`).

### 2. I crediti in JSONB, non in una tabella

I crediti sono pochi (3–8 voci), si leggono e si scrivono sempre insieme al progetto, non si cercano mai da soli
(«tutti i progetti con quel fiorista» non è un requisito). Una tabella `project_credits` costerebbe un join e una
seconda scrittura nella dashboard senza un beneficio oggi. Il database garantisce che `credits` sia un array
(`ck_projects_credits_is_array`); la forma `{ role, name }` la controllano `toProject()` in lettura e il modulo
admin in scrittura (TASK-010). **Quando rivederla**: se un giorno servono pagine per fornitore o ricerche sui
crediti, si passa a una tabella con una migrazione expand / migrate / contract.

### 3. Un solo servizio per leggere i progetti

`src/services/projects.ts` è l'unico punto del sito pubblico che legge `projects`: `getProjects`, `getProject`,
`getFeatured`, `getLatest`, `getByCategory`, `getSiblings`. Ogni riga passa da `toProject()`, che trasforma i
vuoti in valori sicuri (`credits: []`, `featured: false`, `sort_order: 0`, testi vuoti → `undefined`): le pagine non
controllano più se un campo c'è. Gli errori di Supabase diventano `Error` lanciati; la pagina decide cosa mostrare.

Ordine del sito: `sort_order` crescente, poi `created_at` decrescente. Con tutti gli ordini a 0 è l'ordine di oggi.
`getSiblings` usa lo stesso ordine, leggendo l'elenco intero (poche decine di righe) invece di due query con
confronti a due chiavi.

Le scritture (`createProject`, `updateProject`) le aggiunge TASK-010 nello stesso file, in una sezione separata.

## Conseguenze

- **Ordine di rilascio**: la migrazione va applicata **prima** di pubblicare questo codice. `getProjects` ordina per
  `sort_order`: senza la colonna Supabase risponde con un errore e il Portfolio mostrerebbe «Nuovi racconti in
  arrivo». In sviluppo vale lo stesso: applicarla prima di `npm run dev`.
- La dashboard admin legge ancora Supabase direttamente: passa al servizio in TASK-010, con i campi nuovi.
- I test usano il mock di `src/test/supabaseMock.ts`, che ora conosce `order` a più chiavi, `limit` e
  `maybeSingle`, e ha un progetto «vecchio» senza i campi nuovi.
- Manca una migrazione di base che ricrei lo schema da zero (debito in `supabase/SCHEMA.md`).

## Alternative scartate

- **Una tabella `project_credits`**: vedi punto 2.
- **`event_date` come timestamptz**: l'ora di un matrimonio non serve e il fuso sposterebbe il giorno.
- **`featured` facoltativa (null)**: tre stati per una domanda sì / no.
- **Lasciare le query nelle pagine e aggiungere solo le colonne**: quattro copie della stessa query e dello stesso
  tipo, già divergenti oggi.
