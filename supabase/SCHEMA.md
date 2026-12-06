# Schema Supabase — SitoStudioFotografico

> Scritto in TASK-009 il 4 dicembre 2026. Decisioni in [ADR-003](../docs/adr/ADR-003-dati-dei-progetti.md).
> Le modifiche allo schema passano **solo** da file in `supabase/migrations/` (MASTER_PROMPT, *Vincoli tecnici*).

## Come è stato letto

Senza CLI Supabase né credenziali di amministrazione, lo schema è stato letto **in sola lettura** dall'API REST
con la chiave anon di `.env.local`: righe vere di `projects`, risposte di `profiles` e degli URL pubblici dello
storage. Quello che l'API non mostra (tipi esatti, policy, vincoli) è segnato **da verificare**: si verifica
lanciando nel SQL Editor le query di
[`checks/20261204120000_projects_extended_fields.check.sql`](checks/20261204120000_projects_extended_fields.check.sql)
(blocchi 1 e 4) e riportando qui il risultato.

## Tabella `public.projects`

Un progetto = un servizio fotografico pubblicato (storia, galleria). Letta dal sito pubblico tramite
`src/services/projects.ts`; scritta dalla dashboard admin.

| Colonna | Tipo | Null | Default | Note |
|---|---|---|---|---|
| `id` | uuid | no | `gen_random_uuid()` *(da verificare)* | chiave primaria |
| `created_at` | timestamptz | no | `now()` *(da verificare)* | data di caricamento |
| `title` | text | no *(da verificare)* | | |
| `category` | text | no *(da verificare)* | | il **nome** della categoria, come in `src/content/categories.ts` (es. «Feste ed Eventi») |
| `cover_url` | text | no *(da verificare)* | | URL pubblico nel bucket `progetti` |
| `description` | text | sì | | testo breve; oggi a volte contiene crediti scritti a mano («Venue: …») |
| `gallery_urls` | text[] | sì | | URL pubblici nel bucket `progetti` |
| `location` | text | sì | | **nuova** (migrazione 20261204120000) |
| `event_date` | date | sì | | **nuova**: giorno dell'evento, senza ora |
| `intro` | text | sì | | **nuova**: introduzione della storia |
| `credits` | jsonb | no | `'[]'` | **nuova**: array di `{ "role", "name" }`; vincolo `ck_projects_credits_is_array` |
| `featured` | boolean | no | `false` | **nuova**: in evidenza in Home |
| `sort_order` | integer | no | `0` | **nuova**: ordine crescente; a parità il più recente |

Indici: chiave primaria su `id`; **nuovo** `idx_projects_featured_sort_order (featured, sort_order)`.

Verifica dopo la migrazione (6 dicembre 2026, API REST con la chiave anon): le colonne nuove rispondono, le 2 righe ci
sono ancora con `credits = []`, `featured = false`, `sort_order = 0` e gli altri campi nuovi `null`; la query di
`getFeatured()` risponde `[]` senza errori. Vincolo e indice non sono visibili con la chiave anon: si confermano con il
blocco 3 del file di check.

Righe al 4 dicembre 2026: **2**, entrambe in «Feste ed Eventi», con 2 foto di galleria ciascuna; nessuna ha
luogo o crediti strutturati (sono da chiedere al cliente).

## Tabella `public.profiles`

Un profilo per ogni utente di Supabase Auth; serve solo a dire chi è amministratore.

| Colonna | Tipo | Note |
|---|---|---|
| `id` | uuid | lo stesso id di `auth.users` *(chiave esterna da verificare)* |
| `role` | text | `'admin'` apre `/admin` (`ProtectedRoute`, `Navbar`); qualunque altro valore = utente normale |
| `email` | text | *(da verificare: la usa la dashboard nella lista utenti)* |

## Storage: bucket `progetti`

- **Pubblico**: gli URL `…/storage/v1/object/public/progetti/<file>` rispondono 200 senza login (verificato).
- Nomi dei file scelti dalla dashboard: `cover-<timestamp>…` per le copertine, `append-<timestamp>…` per le foto
  aggiunte alla galleria.
- Chi può caricare o cancellare: policy su `storage.objects` *(da verificare, blocco 4 delle query)*.

## Policy RLS (Row Level Security)

Comportamento **osservato** con la chiave anon (nessuna scrittura è stata tentata):

| Tabella | anon legge? | Osservato |
|---|---|---|
| `projects` | **sì** | `select *` restituisce tutte le righe: c'è una policy di lettura pubblica |
| `profiles` | **no** | `select` restituisce `[]` senza errore: RLS attiva e nessuna policy per anon |

Le policy di scrittura su `projects` (insert, update, delete della dashboard) non sono leggibili con la chiave
anon: **da verificare** con il blocco 4 delle query. Quello che ci si aspetta, e che la dashboard presuppone:
scrive solo un utente autenticato con `profiles.role = 'admin'`.

**Le colonne nuove non cambiano le policy**: in PostgreSQL le policy RLS filtrano righe, non colonne, e in
Supabase i ruoli `anon` e `authenticated` hanno i permessi su tutta la tabella. Una policy che oggi lascia
all'admin l'update di `title` gli lascia anche quello di `featured`.

## Migrazioni

| File | Che cosa fa | Applicata |
|---|---|---|
| *(nessun file)* | `projects`, `profiles`, bucket e policy creati a mano dal pannello prima di AI Company OS | sì |
| [`20261204120000_projects_extended_fields.sql`](migrations/20261204120000_projects_extended_fields.sql) | colonne nuove di `projects`, vincolo su `credits`, indice | **sì, 6 dicembre 2026** (dall'operatore, SQL Editor) |

### Come si applica una migrazione

1. Supabase → progetto → **SQL Editor** → *New query*.
2. Lancia i blocchi 1 e 2 del file di check: è la fotografia *prima*.
3. Incolla tutto il file della migrazione → **Run**. È in una transazione: o passa tutta o non cambia niente.
4. Rilancia il file di check: le colonne nuove ci sono, le righe sono le stesse, con `credits = []`,
   `featured = false`, `sort_order = 0`.
5. Apri `/progetti` con `npm run dev`: i racconti si vedono come prima.
6. Aggiorna la colonna «Applicata» qui sopra.

Con la Supabase CLI collegata al progetto il passo 3 è `supabase db push`.

## Debiti

- Manca la migrazione «di base» che ricrea `projects`, `profiles`, bucket e policy da zero: va estratta dal
  database vero (`supabase db dump --schema public` con la CLI, oppure copiando il DDL dal pannello) e salvata
  come la prima migrazione, con data anteriore a 20261204120000.
