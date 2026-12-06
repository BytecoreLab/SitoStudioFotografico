// Il client Supabase FINTO che usano tutti i test.
// setup.ts dice a Vitest: «quando un file importa src/services/supabaseClient, dagli questo».
// È l'unico posto da cui i test leggono dati: nessuna chiamata arriva al vero Supabase.
import { vi } from 'vitest';

type Row = Record<string, unknown>;

// Dati finti, riconoscibili come tali: non sono lavori o persone reali.
// Il 1 e il 3 hanno i campi della migrazione di TASK-009 (luogo, crediti, in evidenza…);
// il 2 è come un progetto caricato prima della migrazione: quei campi non li ha proprio.
export const fakeProjects = [
    {
        id: 'progetto-finto-1',
        title: 'Matrimonio di prova in villa',
        category: 'Matrimoni',
        cover_url: '/test/copertina-1.jpg',
        description: 'Descrizione finta usata solo nei test.',
        gallery_urls: ['/test/foto-1a.jpg', '/test/foto-1b.jpg'],
        created_at: '2026-05-10T10:00:00Z',
        location: 'Villa di prova',
        event_date: '2026-05-09',
        intro: 'Introduzione finta usata solo nei test.',
        credits: [{ role: 'Location', name: 'Villa di prova' }],
        featured: true,
        sort_order: 2,
    },
    {
        id: 'progetto-finto-2',
        title: 'Festa di prova in giardino',
        category: 'Feste ed Eventi',
        cover_url: '/test/copertina-2.jpg',
        description: null,
        gallery_urls: [],
        created_at: '2026-04-02T18:30:00Z',
    },
    {
        id: 'progetto-finto-3',
        title: 'Battesimo di prova in chiesa',
        category: 'Matrimoni',
        cover_url: '/test/copertina-3.jpg',
        description: null,
        gallery_urls: [],
        created_at: '2026-03-15T09:00:00Z',
        location: null,
        event_date: null,
        intro: null,
        credits: [],
        featured: true,
        sort_order: 1,
    },
];

export const fakeProfiles = [
    { id: 'utente-admin', role: 'admin', email: 'admin@example.test' },
    // Qualunque ruolo diverso da 'admin' vale come utente normale
    { id: 'utente-ospite', role: 'guest', email: 'ospite@example.test' },
];

const tables: Record<string, Row[]> = {
    projects: fakeProjects,
    profiles: fakeProfiles,
};

interface FakeResult {
    data: unknown;
    error: { message: string } | null;
}

// Imita una query di Supabase: from('projects').select('*').eq(...).order(...) e poi await.
// Ogni metodo restituisce la query stessa (così si possono mettere in fila);
// "then" fa funzionare await e restituisce { data, error } come Supabase.
class FakeQuery implements PromiseLike<FakeResult> {
    private rows: Row[];
    private onlyFirst: 'no' | 'single' | 'maybeSingle' = 'no';
    // Come in SQL: il primo order è il criterio principale, i successivi decidono a parità
    private sortKeys: { column: string; direction: number }[] = [];
    private maxRows?: number;

    constructor(rows: Row[]) {
        this.rows = [...rows];
    }

    select() {
        return this;
    }

    eq(column: string, value: unknown) {
        this.rows = this.rows.filter(row => row[column] === value);
        return this;
    }

    order(column: string, { ascending = true }: { ascending?: boolean } = {}) {
        this.sortKeys.push({ column, direction: ascending ? 1 : -1 });
        return this;
    }

    limit(count: number) {
        this.maxRows = count;
        return this;
    }

    // Una riga sola: se non c'è è un errore (come .single() di Supabase)
    single() {
        this.onlyFirst = 'single';
        return this;
    }

    // Una riga sola o nessuna: se non c'è, data è null senza errore
    maybeSingle() {
        this.onlyFirst = 'maybeSingle';
        return this;
    }

    then<R1 = FakeResult, R2 = never>(
        onFulfilled?: ((value: FakeResult) => R1 | PromiseLike<R1>) | null,
        onRejected?: ((reason: unknown) => R2 | PromiseLike<R2>) | null,
    ): PromiseLike<R1 | R2> {
        return Promise.resolve(this.result()).then(onFulfilled, onRejected);
    }

    private result(): FakeResult {
        let rows = [...this.rows].sort((a, b) => {
            for (const { column, direction } of this.sortKeys) {
                const byColumn = compareValues(a[column], b[column], direction);
                if (byColumn !== 0) return byColumn;
            }
            return 0;
        });
        if (this.maxRows !== undefined) rows = rows.slice(0, this.maxRows);

        if (this.onlyFirst === 'no') return { data: rows, error: null };
        const first = rows[0];
        if (first) return { data: first, error: null };
        return this.onlyFirst === 'maybeSingle'
            ? { data: null, error: null }
            : { data: null, error: { message: 'Nessuna riga trovata (mock)' } };
    }
}

// Numeri come numeri (2 prima di 10), il resto come testo; i valori mancanti in fondo,
// come fa PostgreSQL in ordine crescente (NULLS LAST)
function compareValues(a: unknown, b: unknown, direction: number): number {
    const aMissing = a === null || a === undefined;
    const bMissing = b === null || b === undefined;
    if (aMissing || bMissing) return aMissing === bMissing ? 0 : (aMissing ? 1 : -1) * direction;
    if (typeof a === 'number' && typeof b === 'number') return (a - b) * direction;
    return String(a).localeCompare(String(b)) * direction;
}

// Stesso nome dell'export vero di src/services/supabaseClient.ts.
// Le funzioni sono vi.fn: un test può chiedere «è stata chiamata?» o cambiarne la risposta.
export const supabase = {
    from: vi.fn((table: string) => {
        const rows = tables[table];
        if (!rows) {
            throw new Error(`Tabella "${table}" non prevista nel mock: aggiungila in src/test/supabaseMock.ts`);
        }
        return new FakeQuery(rows);
    }),
    auth: {
        // Di base nessuno ha fatto il login
        getSession: vi.fn(async () => ({ data: { session: null }, error: null })),
        onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: () => {} } } })),
        signOut: vi.fn(async () => ({ error: null })),
    },
};
