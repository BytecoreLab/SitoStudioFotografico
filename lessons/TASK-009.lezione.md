# Lezione — Colonne nuove su Supabase con una migrazione, e un servizio unico per leggere i progetti

> Lezione di ripasso di [TASK-009](../tasks/TASK-009.md). Il codice è **già scritto**: qui lo ripercorri
> nell'ordine in cui conviene leggerlo. Esito completo in [TASK-009.esito.md](../tasks/TASK-009.esito.md).

## In parole semplici

Ogni progetto del Portfolio è una riga della tabella `projects` su Supabase. Finora la riga sapeva solo titolo,
categoria, copertina, descrizione e galleria; ora le aggiungiamo luogo, data, introduzione, crediti, «in
evidenza» e ordine. Lo facciamo con una **migrazione**: un file SQL con un numero (la data) che dice al database
«aggiungi queste colonne», senza toccare quello che c'è. È come aggiungere colonne a un registro cartaceo già
scritto: le righe vecchie restano, nelle colonne nuove c'è un trattino o un valore di partenza.

Poi mettiamo uno **sportello unico**: `src/services/projects.ts`. Le pagine non vanno più a frugare nel database
ognuna a modo suo; chiedono allo sportello («dammi i progetti in evidenza») e ricevono progetti già in ordine,
con i campi vuoti sistemati.

## Prova a prevedere

Nel database ci sono già 2 progetti. La migrazione aggiunge `featured boolean not null default false`.
**Che cosa succede alle 2 righe esistenti: la migrazione fallisce perché sono vuote, oppure no? E che valore
avranno?**

**Risposta**: non fallisce. `not null` da solo fallirebbe (le righe vecchie avrebbero `null` in una colonna che
non lo ammette), ma insieme a `default false` PostgreSQL riempie subito le righe esistenti con `false`. Le 2 righe
diventano «non in evidenza», che è proprio la verità. Per `location`, che è facoltativa e senza default, le righe
vecchie avranno `null`: non sappiamo il luogo, e inventarlo sarebbe peggio.

## Passo 1 — La migrazione

**File**: `supabase/migrations/20261204120000_projects_extended_fields.sql` (già scritto) — le parti che contano

```sql
begin;

alter table public.projects
    add column location   text,
    add column event_date date,
    add column intro      text,
    add column credits    jsonb   not null default '[]'::jsonb,
    add column featured   boolean not null default false,
    add column sort_order integer not null default 0;

alter table public.projects
    add constraint ck_projects_credits_is_array check (jsonb_typeof(credits) = 'array');

create index idx_projects_featured_sort_order on public.projects (featured, sort_order);

commit;
```

**Riga per riga**

- `20261204120000_…` (il nome del file) — anno, mese, giorno, ore, minuti, secondi. La Supabase CLI applica le
  migrazioni in ordine di nome: la data in testa garantisce l'ordine giusto.
- `begin;` … `commit;` — una **transazione**: o passano tutte le istruzioni, o se una fallisce il database torna
  com'era. Niente tabella a metà.
- `alter table public.projects` — «modifica la tabella projects» (nello schema `public`, quello che vede l'API).
- `add column location text,` — colonna di testo **facoltativa**: senza `not null`, può restare vuota.
- `add column event_date date,` — tipo `date`: solo il giorno, senza ora. Un matrimonio è «il 9 maggio», non
  «il 9 maggio alle 00:00 di Greenwich», che in Italia potrebbe diventare l'8.
- `add column credits jsonb not null default '[]'::jsonb,` — `jsonb` è JSON salvato in forma binaria. `'[]'` è un
  array vuoto; `::jsonb` dice a PostgreSQL di leggere quel testo come JSON.
- `featured boolean not null default false` — sì/no, sempre presente, di partenza «no».
- `sort_order integer not null default 0` — un numero intero; tutti a 0 vuol dire «nessun ordine speciale».
- `add constraint ck_projects_credits_is_array check (…)` — un **vincolo** con un nome. `jsonb_typeof(credits)`
  dice che tipo di JSON c'è dentro; il `check` rifiuta ogni riga in cui non è un array. Così nessuno (né la
  dashboard, né un errore) può salvare `{"role": "Fiori"}` al posto di `[{"role": "Fiori", …}]`.
- `create index idx_projects_featured_sort_order on … (featured, sort_order)` — un **indice**: come l'indice
  analitico di un libro, permette di trovare i progetti in evidenza già in ordine senza sfogliare tutta la tabella.

**Perché**: la regola del progetto è «migrazioni versionate e additive». *Additiva* vuol dire che aggiunge e basta:
niente `drop` (cancella) né `rename` (rinomina), che romperebbero il Portfolio e la dashboard già in uso.
*Versionata* vuol dire che è un file nel repository: chiunque può ricostruire lo stesso database.

## Passo 2 — Le verifiche, prima e dopo

**File**: `supabase/checks/20261204120000_projects_extended_fields.check.sql` (già scritto) — un pezzo

```sql
select count(*)                                       as righe,
       count(*) filter (where credits = '[]'::jsonb)  as crediti_vuoti,
       count(*) filter (where featured = false)       as non_in_evidenza
from public.projects;
```

**Riga per riga**

- `count(*)` — quante righe ci sono in tutto. Prima e dopo la migrazione il numero deve essere lo stesso.
- `count(*) filter (where …)` — conta solo le righe che rispettano la condizione. Dopo la migrazione tutte e tre
  le colonne devono dare lo stesso numero di `righe`: vuol dire che ogni riga vecchia ha ricevuto i default.

**Perché**: una migrazione non è riuscita solo perché il comando non ha dato errore. Si guarda il risultato.

## Passo 3 — Il tipo `Project` e la funzione che «ripulisce» le righe

**File**: `src/services/projects.ts` (già scritto) — la prima metà

```ts
export interface Credit {
    role: string;
    name: string;
}

export interface Project {
    id: string;
    title: string;
    // …
    location?: string;
    event_date?: string;
    intro?: string;
    credits: Credit[];
    featured: boolean;
    sort_order: number;
}

type ProjectRow = Partial<Record<keyof Project, unknown>>;

function text(value: unknown): string | undefined {
    return typeof value === 'string' && value.trim() !== '' ? value : undefined;
}

export function toProject(row: ProjectRow): Project {
    return {
        // …
        location: text(row.location),
        credits: toCredits(row.credits),
        featured: row.featured === true,
        sort_order: typeof row.sort_order === 'number' ? row.sort_order : 0,
    };
}
```

**Riga per riga**

- `export interface Credit` — la forma di una voce dei crediti: un ruolo e un nome, tutti e due testo.
- `location?: string;` — il `?` dice a TypeScript «può mancare». Chi lo usa è obbligato a gestire il caso vuoto.
- `credits: Credit[];` — senza `?`: c'è **sempre**, al massimo è un array vuoto. Una pagina può fare
  `project.credits.map(…)` senza controllare niente.
- `type ProjectRow = Partial<Record<keyof Project, unknown>>;` — la riga come arriva dal database: ogni campo
  *forse* c'è (`Partial`) e di tipo *sconosciuto* (`unknown`). Siamo onesti: dal database può arrivare di tutto.
- `function text(value)` — restituisce il testo solo se è davvero testo e non è fatto di soli spazi; altrimenti
  `undefined`. `null`, `''` e `'   '` diventano tutti «manca».
- `featured: row.featured === true,` — vale `true` solo se nel database c'è proprio `true`. `null`, `undefined`,
  `'true'` (stringa) diventano `false`.
- `typeof row.sort_order === 'number' ? row.sort_order : 0` — l'operatore `? :` è un «se… allora… altrimenti»
  in una riga: se è un numero lo usa, altrimenti 0.

**Perché**: la conversione si fa **una volta**, all'ingresso. Dopo, tutto il sito lavora con valori certi. È la
risposta al rischio della fase: «i progetti già caricati non hanno luogo né crediti, le pagine devono funzionare
con i campi vuoti».

## Passo 4 — Le funzioni di lettura

**File**: `src/services/projects.ts` (già scritto) — due funzioni

```ts
export async function getFeatured(): Promise<Project[]> {
    const { data, error } = await supabase
        .from(TABLE)
        .select('*')
        .eq('featured', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false });
    return rowsToProjects(data, error, 'Lettura dei progetti in evidenza');
}

export async function getSiblings(id: string): Promise<{ prev?: Project; next?: Project }> {
    const projects = await getProjects();
    const index = projects.findIndex(project => project.id === id);
    if (index === -1) return {};
    return { prev: projects[index - 1], next: projects[index + 1] };
}
```

**Riga per riga**

- `async function … : Promise<Project[]>` — una funzione che risponde «più tardi» (deve aspettare la rete) con
  un elenco di progetti.
- `const { data, error } = await supabase…` — Supabase risponde sempre con due cose: i dati, oppure l'errore.
- `.eq('featured', true)` — in SQL: `where featured = true`.
- `.order('sort_order', …)` e poi `.order('created_at', …)` — due criteri, come in una classifica: prima conta
  l'ordine scelto, a parità il progetto più recente.
- `return rowsToProjects(…)` — se c'è un errore lancia un `Error`, altrimenti passa ogni riga da `toProject`.
- `projects.findIndex(…)` — la posizione del progetto nell'elenco, oppure `-1` se non c'è.
- `projects[index - 1]` — quello prima. Se `index` è 0, `projects[-1]` in JavaScript è `undefined`: il primo
  progetto non ha un precedente, e il tipo `prev?: Project` lo dice.

**Perché**: le query stanno in un solo file; se domani cambia l'ordine del sito, si cambia qui e cambiano tutte le
pagine insieme.

## Passo 5 — Le pagine chiedono allo sportello

**File**: `src/pages/Projects.tsx` (modifica)

```tsx
import { getProjects, type Project } from '../services/projects';

useEffect(() => {
    getProjects()
        .then(setProjects)
        .catch(err => console.error('Errore nel caricamento dei progetti:', err))
        .finally(() => setLoading(false));
}, []);
```

**Riga per riga**

- `import { getProjects, type Project }` — la pagina prende funzione e tipo dal servizio; la sua vecchia
  `interface Project` è sparita.
- `.then(setProjects)` — quando arrivano, i progetti diventano lo stato della pagina.
- `.catch(…)` — se il servizio lancia un errore, finisce in console e la pagina mostra «Nuovi racconti in arrivo».
- `.finally(() => setLoading(false))` — in ogni caso, finito il caricamento.

**File**: `src/pages/CategoryView.tsx` (modifica) — il pezzo nuovo

```tsx
const [result, setResult] = useState<{ category: string; projects: Project[] } | null>(null);

useEffect(() => {
    if (!categoryName) return;
    let cancelled = false;
    getByCategory(categoryName)
        .catch(() => [])
        .then(projects => {
            if (!cancelled) setResult({ category: categoryName, projects });
        });
    return () => {
        cancelled = true;
    };
}, [categoryName]);

const loading = result === null || result.category !== category.name;
```

**Riga per riga**

- `useState<{ category; projects } | null>` — lo stato ricorda **per quale categoria** sono stati caricati i
  progetti.
- `let cancelled = false;` e `return () => { cancelled = true; }` — se cambi categoria prima che arrivi la
  risposta, React chiama la funzione di pulizia: la risposta vecchia arriva tardi e viene ignorata.
- `const loading = … result.category !== category.name;` — «sta caricando» non è più uno stato da accendere e
  spegnere: si **ricava**. Se il risultato è di un'altra categoria, stiamo ancora caricando.

**Perché**: la regola `react-hooks/set-state-in-effect` vieta `setLoading(true)` scritto direttamente dentro
l'effetto (fa ridisegnare la pagina due volte). Ricavare il valore è più semplice e corregge anche la corsa fra
due risposte.

## Passo 6 — I test con il database finto

**File**: `src/services/projects.test.ts` (già scritto) — un test

```ts
it('tiene solo featured = true e ordina per sort_order crescente', async () => {
    const featured = await getFeatured();

    expect(ids(featured)).toEqual(['progetto-finto-3', 'progetto-finto-1']);
    expect(featured.every(project => project.featured)).toBe(true);
});
```

**Riga per riga**

- `await getFeatured()` — chiama il servizio vero, ma il client Supabase è quello finto di
  `src/test/supabaseMock.ts` (lo sostituisce `src/test/setup.ts`).
- `toEqual(['progetto-finto-3', 'progetto-finto-1'])` — nel mock il 3 ha `sort_order` 1 e l'1 ha 2; il 2 non è
  in evidenza. Se il filtro o l'ordine sparissero, il test diventerebbe rosso.
- `every(project => project.featured)` — controlla che **ogni** progetto restituito sia in evidenza.

**Perché**: per far funzionare `.order(…).order(…)`, `.limit(…)` e `.maybeSingle()` il mock ha imparato a
ordinare con più criteri, come fa SQL. Un mock che ordina male farebbe passare un servizio sbagliato.

## Mettiti alla prova

### Quiz — Perché `credits` ha `not null default '[]'` e `location` no?

- [ ] Perché il JSON non può essere `null` in PostgreSQL
- [x] Perché «nessun credito» si dice bene con una lista vuota, mentre un luogo sconosciuto non ha un valore vero di partenza
- [ ] Perché `location` verrà cancellata in una migrazione futura

**Spiegazione**: un default deve essere un valore **vero** del dominio. Una lista vuota di crediti è vera; un
luogo di partenza («Italia»? «—»?) sarebbe un dato inventato. Per `location` la cosa onesta è `null`, e il
servizio lo trasforma in `undefined`.

### Completa — Il vincolo che impedisce crediti che non siano un array

```sql
alter table public.projects
    add constraint ck_projects_credits_is_array check (___(credits) = 'array');
```

**Soluzione**: `jsonb_typeof`

**Spiegazione**: `jsonb_typeof` restituisce il tipo del valore JSON: `'array'`, `'object'`, `'string'`,
`'number'`, `'boolean'` o `'null'`. Il `check` accetta solo le righe in cui vale `'array'`.

### Trova l'errore — Una migrazione che sembra additiva

```sql
begin;
alter table public.projects add column featured boolean not null;
commit;
```

**Soluzione**: riga 2

**Spiegazione**: la tabella ha già 2 righe. Una colonna `not null` senza `default` le lascerebbe con `null`, che
il vincolo vieta: PostgreSQL rifiuta l'istruzione e, grazie alla transazione, non cambia niente. Correzione:
`add column featured boolean not null default false`.

### Spiega a parole tue — Perché le pagine non devono più chiamare `supabase.from('projects')` direttamente?

**Punti chiave**:

- un solo posto per le query: ordine, filtri e nomi delle colonne si cambiano una volta sola
- un solo tipo `Project`: prima ce n'erano tre diversi e incompleti
- i campi vuoti si sistemano all'ingresso (`toProject`), le pagine non devono controllarli
- si testa il servizio con il mock, senza disegnare le pagine

## Cosa hai imparato

- **Migrazione additiva**: aggiunge colonne, vincoli e indici senza cancellare o rinominare; i dati esistenti restano validi.
- **`not null` + `default`**: insieme riempiono le righe esistenti; `not null` da solo su una tabella piena fallisce.
- **Vincolo `check` con un nome**: il database rifiuta i dati sbagliati, e l'errore dice quale regola è stata violata.
- **Servizio unico**: le pagine chiedono i dati a un modulo, che nasconde il database e restituisce tipi certi.
- **Normalizzare all'ingresso**: `null`, stringhe vuote e campi mancanti diventano valori sicuri una volta sola.
- **Ricavare invece di memorizzare**: «sta caricando» si calcola dal risultato, non serve un altro stato.
