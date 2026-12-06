# Lezione — I campi nuovi dei progetti nella dashboard admin

## In parole semplici

Dopo TASK-009 un progetto ha sei informazioni nuove: luogo, data dell'evento, introduzione, crediti
(chi ha fatto i fiori, l'abito, la location…), «in evidenza» e ordine. Ma una colonna nel database
non si riempie da sola: serve un modulo dove l'admin le scrive. In questa task abbiamo aggiunto quei
campi al modulo di caricamento e a quello di modifica, un interruttore «In evidenza» nell'elenco, e
abbiamo fatto passare tutte le scritture da un solo file, `src/services/projects.ts`.
È come la segreteria di uno studio: chi compila le schede non va in archivio a scrivere sui faldoni,
consegna la scheda allo sportello (`projects.ts`), che la mette in ordine e la archivia.

## Prova a prevedere

Nel modulo l'admin cancella il luogo di un progetto e salva. Se il codice mandasse a Supabase
`{ location: undefined }`, il luogo nel database si svuoterebbe?

**Risposta**: no. Supabase riceve i dati come JSON, e `JSON.stringify({ location: undefined })` dà `"{}"`:
la chiave sparisce, quindi il database non sa che deve cambiare `location` e il vecchio luogo resta.
Per svuotare un campo bisogna mandare `null`. Per questo `toRow` (passo 3) trasforma il testo vuoto
o `undefined` in `null`.

## Passo 1 — Il ponte fra il modulo e il progetto

**File**: `src/components/admin/projectForm.ts` (già scritto)

Un `<input>` restituisce sempre una stringa, anche quando ci scrivi un numero o una data. Il database
invece vuole una data, un numero intero, un array di crediti. Questo file traduce nei due sensi.

```ts
export interface CreditRow {
    key: string;
    role: string;
    name: string;
}

export interface ProjectDetailsForm {
    location: string;
    event_date: string;
    intro: string;
    credits: CreditRow[];
    featured: boolean;
    sort_order: string;
}

export function detailsFormFrom(project: Project): ProjectDetailsForm {
    return {
        location: project.location ?? '',
        event_date: project.event_date ?? '',
        intro: project.intro ?? '',
        credits: project.credits.map((credit: Credit) => newCreditRow(credit.role, credit.name)),
        featured: project.featured,
        sort_order: String(project.sort_order),
    };
}

export function readDetailsForm(form: ProjectDetailsForm): DetailsResult {
    const credits: Credit[] = [];
    for (const [index, row] of form.credits.entries()) {
        const role = row.role.trim();
        const name = row.name.trim();
        if (role === '' && name === '') continue;
        if (role === '' || name === '') {
            return { ok: false, error: `Errore: al credito ${index + 1} manca ${role === '' ? 'il ruolo' : 'il nome'}.` };
        }
        credits.push({ role, name });
    }

    const orderText = form.sort_order.trim();
    const sortOrder = orderText === '' ? 0 : Number(orderText);
    if (!Number.isInteger(sortOrder)) {
        return { ok: false, error: "Errore: l'ordine deve essere un numero intero (0, 1, 2…)." };
    }

    return { ok: true, details: { location: optionalText(form.location), /* … */ credits, featured: form.featured, sort_order: sortOrder } };
}
```

**Riga per riga**

- `interface CreditRow { key; role; name }` — una riga dell'editor dei crediti. `key` serve solo a React per riconoscere la riga quando ne togli una in mezzo: non arriva mai nel database.
- `sort_order: string` — nel modulo l'ordine è testo, perché è quello che dà l'`<input type="number">`. Diventa numero solo alla fine.
- `project.location ?? ''` — se il progetto non ha luogo (`undefined`), il campo parte vuoto. `??` usa il valore a destra solo quando quello a sinistra è `null` o `undefined`.
- `project.credits.map(... newCreditRow(...))` — ogni credito già salvato diventa una riga dell'editor, con una chiave nuova.
- `for (const [index, row] of form.credits.entries())` — scorre le righe sapendo anche la posizione, per poter dire «al credito 2 manca il nome».
- `if (role === '' && name === '') continue;` — una riga lasciata vuota si ignora: non è un errore, l'admin ha solo cliccato «Aggiungi» una volta di troppo.
- `if (role === '' || name === '') return { ok: false, … }` — mezza riga invece è quasi certamente una svista, e la diciamo invece di salvarla a metà.
- `Number.isInteger(sortOrder)` — `Number('1.5')` dà 1.5 e `Number('primo')` dà `NaN`: nessuno dei due è un intero, la colonna `sort_order` è `integer`.
- `{ ok: true, details } | { ok: false, error }` — una *union discriminata*: chi chiama controlla `read.ok`, e TypeScript sa che dopo `if (!read.ok) return` esiste `read.details`.

**Perché**: tenere la traduzione fuori dal componente la rende facile da provare (`projectForm.test.ts`
non disegna niente, chiama solo funzioni) e la riusano sia il caricamento sia la modifica.

## Passo 2 — L'editor dei crediti

**File**: `src/components/admin/CreditsEditor.tsx` (già scritto)

```tsx
export default function CreditsEditor({ credits, onChange }: CreditsEditorProps) {
    const [addedKey, setAddedKey] = useState<string | null>(null);

    const updateRow = (key: string, field: 'role' | 'name', value: string) => {
        onChange(credits.map(row => (row.key === key ? { ...row, [field]: value } : row)));
    };

    const addRow = () => {
        const row = newCreditRow();
        setAddedKey(row.key);
        onChange([...credits, row]);
    };

    const removeRow = (key: string) => {
        onChange(credits.filter(row => row.key !== key));
    };

    return (
        <fieldset className="admin-credits">
            <legend className="admin-field__label">Crediti</legend>
            {/* … */}
            {credits.map((row, index) => (
                <li key={row.key} className="admin-credits__row">
                    <input aria-label={`Ruolo del credito ${index + 1}`} value={row.role}
                        onChange={e => updateRow(row.key, 'role', e.target.value)}
                        autoFocus={row.key === addedKey} />
                    {/* nome e «Rimuovi» */}
                </li>
            ))}
            <button type="button" onClick={addRow}>+ Aggiungi credito</button>
        </fieldset>
    );
}
```

**Riga per riga**

- `({ credits, onChange })` — l'editor non tiene i crediti per sé: li riceve dal genitore e gli restituisce la lista nuova. Si dice componente *controllato*: la verità sta in un posto solo.
- `credits.map(row => row.key === key ? { ...row, [field]: value } : row)` — crea una lista nuova in cui solo la riga toccata cambia. In React lo stato non si modifica sul posto: si sostituisce.
- `[field]: value` — la chiave fra parentesi quadre è calcolata: vale `role` o `name` a seconda di chi ha chiamato.
- `[...credits, row]` — la lista vecchia più la riga nuova in fondo.
- `credits.filter(row => row.key !== key)` — tiene tutte le righe tranne quella da togliere.
- `<fieldset>` e `<legend>` — raggruppano i campi sotto un titolo: lo screen reader dice «Crediti, gruppo».
- `key={row.key}` — una chiave stabile. Con l'indice (`key={index}`), togliendo la prima riga React riuserebbe il primo `<input>` per la riga che prima era seconda: con il focus e il cursore al posto sbagliato.
- `aria-label={`Ruolo del credito ${index + 1}`}` — ogni campo ha un nome diverso per chi usa lo screen reader (e per i test).
- `autoFocus={row.key === addedKey}` — `autoFocus` agisce solo quando l'elemento compare: la riga appena aggiunta riceve il cursore, le altre no.
- `type="button"` — dentro un `<form>` un pulsante senza tipo è `submit`: «Aggiungi credito» salverebbe il modulo.

## Passo 3 — Le scritture in un posto solo

**File**: `src/services/projects.ts` (già scritto, sezione «Scritture (TASK-010)» in fondo)

```ts
export type ProjectWrite = Omit<Project, 'id' | 'created_at'>;

const NULLABLE_TEXT: readonly string[] = ['description', 'location', 'event_date', 'intro'];

export function toRow(fields: Partial<ProjectWrite>): Record<string, unknown> {
    const row: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(fields)) {
        if (NULLABLE_TEXT.includes(key)) {
            row[key] = typeof value === 'string' && value.trim() !== '' ? value.trim() : null;
        } else if (key === 'credits') {
            row.credits = ((value as Credit[] | undefined) ?? []).map(credit => ({ role: credit.role.trim(), name: credit.name.trim() }));
        } else if (value !== undefined) {
            row[key] = value;
        }
    }
    return row;
}

export async function updateProject(id: string, patch: Partial<ProjectWrite>): Promise<void> {
    const row = toRow(patch);
    if (Object.keys(row).length === 0) return;
    const { data, error } = await supabase.from(TABLE).update(row).eq('id', id).select('id');
    if (error) throw new Error(`Aggiornamento del progetto ${id}: ${error.message}`);
    if (!Array.isArray(data) || data.length === 0) {
        throw new Error(`Aggiornamento del progetto ${id}: nessuna riga modificata (progetto inesistente o permessi mancanti)`);
    }
}
```

**Riga per riga**

- `Omit<Project, 'id' | 'created_at'>` — i campi che l'admin può scrivere: tutti tranne quelli che decide il database.
- `Partial<ProjectWrite>` — tutti facoltativi: `updateProject(id, { featured: true })` cambia solo `featured`.
- `Object.entries(fields)` — scorre solo le chiavi che chi chiama ha scritto. Una chiave assente resta com'è nel database: è così che «salva il luogo» non cancella la galleria.
- `NULLABLE_TEXT.includes(key) … : null` — la risposta alla domanda iniziale: il testo vuoto diventa `null`, e il campo si svuota davvero.
- `.map(credit => ({ role, name }))` — dall'array esce solo `{ role, name }`: niente `key` dell'editor o altro che non deve finire nel `jsonb`.
- `.update(row).eq('id', id)` — «aggiorna la riga con questo id». Senza `.eq` aggiornerebbe tutta la tabella (le policy di Supabase lo impediscono, ma meglio non provarci).
- `.select('id')` — chiede a Supabase di restituire le righe toccate. Se le policy RLS non permettono la scrittura, Supabase **non dà errore**: aggiorna zero righe. Contandole lo scopriamo e lo diciamo all'admin, invece di scrivere «aggiornato!» senza che sia vero.
- `throw new Error(…)` — come le letture di TASK-009: il servizio lancia, la pagina decide che cosa mostrare.

**Perché**: prima la dashboard chiamava `supabase.from('projects')` in sei punti diversi, ognuno a modo
suo (uno non controllava nemmeno l'errore). Con un solo sportello la regola «testo vuoto → null» vale
ovunque, e un test basta a provarla.

## Passo 4 — La dashboard usa il ponte e lo sportello

**File**: `src/pages/AdminDashboard.tsx` (modifica)

```tsx
const [details, setDetails] = useState<ProjectDetailsForm>(emptyDetailsForm);

const openEditMode = (proj: Project) => {
    setEditingProject(proj);
    setTitle(proj.title);
    setCategory(proj.category);
    setDetails(detailsFormFrom(proj));
    setStatus('');
};

const handleSaveDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    const read = readDetailsForm(details);
    if (!read.ok) return setStatus(read.error);

    setStatus("Salvataggio dei dettagli...");
    try {
        await updateProject(editingProject.id, { title, category, ...read.details });
        setStatus("Dettagli aggiornati!");
        setEditingProject({ ...editingProject, title, category, ...read.details });
        fetchProjects();
    } catch (err: unknown) {
        setStatus("Errore aggiornamento dei dettagli: " + errorMessage(err));
    }
};

const handleToggleFeatured = async (proj: Project) => {
    const featured = !proj.featured;
    try {
        await updateProject(proj.id, { featured });
        setAllProjects(list => list.map(p => (p.id === proj.id ? { ...p, featured } : p)));
        setStatus(featured ? `«${proj.title}» ora è in evidenza.` : `«${proj.title}» non è più in evidenza.`);
    } catch (err: unknown) {
        setStatus("Errore: in evidenza non aggiornato. " + errorMessage(err));
    }
};
```

**Riga per riga**

- `useState<ProjectDetailsForm>(emptyDetailsForm)` — passiamo la funzione, non `emptyDetailsForm()`: React la chiama solo la prima volta.
- `setDetails(detailsFormFrom(proj))` — aprendo la modifica il modulo si riempie con quello che il progetto ha già. Se partisse vuoto, salvare cancellerebbe luogo e crediti.
- `e.preventDefault()` — un `<form>` che si invia ricaricherebbe la pagina: lo fermiamo e salviamo noi.
- `if (!read.ok) return setStatus(read.error);` — prima si controlla, poi si scrive: con un credito a metà non parte nessuna chiamata.
- `{ title, category, ...read.details }` — titolo, categoria e i sei campi nuovi. Copertina, galleria e descrizione non ci sono: restano come sono.
- `setAllProjects(list => list.map(…))` — l'interruttore si aggiorna sullo schermo solo **dopo** che il database ha detto sì. Se la scrittura fallisce, resta com'era e compare l'errore.
- `try { … } catch (err: unknown)` — `unknown`, non `any`: prima di usarlo, `errorMessage` controlla che sia davvero un `Error`.

Nell'elenco ogni progetto ha l'interruttore:

```tsx
<label className="admin-list__featured">
    <input type="checkbox" role="switch" className="admin-switch"
        checked={p.featured}
        onChange={() => handleToggleFeatured(p)}
        aria-label={`In evidenza: ${p.title}`} />
    In evidenza
</label>
```

- `role="switch"` — per lo screen reader non è una casella da spuntare ma un interruttore acceso/spento, che agisce subito.
- `aria-label={`In evidenza: ${p.title}`}` — nell'elenco ci sono tanti interruttori: il nome dice di quale progetto è ciascuno.

## Passo 5 — Provare senza toccare il database vero

**File**: `src/test/fakeProjectWrites.ts` (già scritto) e `src/pages/AdminDashboard.test.tsx` (già scritto)

```ts
fakeSupabase.from.mockImplementation((table: string) => {
    const query = defaultFrom(table);
    if (table !== 'projects') return query;
    return Object.assign(query, {
        update: (row: Record<string, unknown>) => ({
            eq: (_column: string, id: unknown) => ({
                select: () => {
                    writes.update(row, id);
                    return changed(id);
                },
            }),
        }),
        /* insert e delete uguali */
    });
});
```

- `defaultFrom(table)` — la query finta del mock condiviso, che sa leggere i progetti finti.
- `Object.assign(query, { update … })` — le aggiungiamo i metodi di scrittura, solo nei test che chiamano `installFakeProjectWrites()`. Il mock condiviso resta com'è (lo usa anche TASK-009).
- `update → eq → select` — la stessa catena che chiama `updateProject`: ogni metodo restituisce il pezzo successivo.
- `writes.update(row, id)` — registra che cosa si voleva scrivere: il test poi controlla `writes.update.mock.calls[0]`.
- `restoreSupabaseFrom()` in `afterEach` — `clearMocks` azzera il conteggio delle chiamate ma **non** l'implementazione: senza rimetterla, il test successivo erediterebbe le scritture finte.

## Mettiti alla prova

### Quiz — Perché `updateProject` aggiunge `.select('id')` dopo `.eq('id', id)`?

- [ ] Perché senza `select` Supabase non esegue l'update
- [x] Perché se le policy non permettono la scrittura Supabase non dà errore, aggiorna zero righe: contando le righe restituite lo scopriamo
- [ ] Per ricaricare il progetto aggiornato e mostrarlo nella pagina

**Spiegazione**: con RLS una scrittura non permessa non è un errore, è «zero righe trovate». Senza contarle
la dashboard scriverebbe «Dettagli aggiornati!» anche quando non è cambiato niente.

### Completa — l'editor che toglie una riga

```tsx
const removeRow = (key: string) => {
    onChange(credits.___(row => row.key !== key));
};
```

**Soluzione**: `filter`

**Spiegazione**: `filter` restituisce una lista **nuova** con le sole righe per cui la condizione è vera:
tutte tranne quella con quella chiave. `splice` invece cambierebbe la lista sul posto, e React non se ne accorgerebbe.

### Trova l'errore — il luogo non si cancella

```ts
export function toRow(fields: Partial<ProjectWrite>) {
    const row: Record<string, unknown> = { ...fields };
    return row;
}
// updateProject('p1', { location: undefined })  → il luogo resta nel database
```

**Soluzione**: riga 2

**Spiegazione**: copiando i campi così com'è, `location: undefined` arriva a Supabase come JSON, e
`JSON.stringify` scarta le chiavi `undefined`: la richiesta non dice nulla del luogo. La correzione è la
regola di `toRow`: per i campi di testo facoltativi, vuoto o `undefined` diventa `null`.

### Spiega a parole tue — Perché il modulo di modifica parte dai dati del progetto (`detailsFormFrom`) e non da un modulo vuoto?

**Punti chiave**:

- `updateProject` scrive tutte le chiavi che riceve, e il salvataggio manda tutti e sei i campi nuovi
- con un modulo vuoto, salvare solo per cambiare il titolo cancellerebbe luogo, data, introduzione e crediti
- partire dai dati esistenti è il criterio «i progetti esistenti si modificano senza perdere dati», e un test lo prova (aprire e salvare senza cambiare nulla rimanda gli stessi dati)

## Cosa hai imparato

- **Componente controllato**: il valore sta nel genitore; il campo lo mostra e chiama `onChange` con quello nuovo.
- **Key stabili**: nelle liste che cambiano la chiave è un id della riga, mai l'indice.
- **undefined ≠ null nel JSON**: per svuotare un campo nel database si manda `null`; `undefined` sparisce.
- **Un solo sportello per le scritture**: `projects.ts` applica le stesse regole ovunque e si prova con un test solo.
- **RLS e zero righe**: una scrittura non permessa può non dare errore; si contano le righe toccate.
- **Union discriminata**: `{ ok: true, details } | { ok: false, error }` obbliga chi chiama a gestire l'errore.
