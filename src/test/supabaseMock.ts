// Il client Supabase FINTO che usano tutti i test.
// setup.ts dice a Vitest: «quando un file importa src/services/supabaseClient, dagli questo».
// È l'unico posto da cui i test leggono dati: nessuna chiamata arriva al vero Supabase.
import { vi } from 'vitest';

type Row = Record<string, unknown>;

// Dati finti, riconoscibili come tali: non sono lavori o persone reali.
export const fakeProjects = [
    {
        id: 'progetto-finto-1',
        title: 'Matrimonio di prova in villa',
        category: 'Matrimoni',
        cover_url: '/test/copertina-1.jpg',
        description: 'Descrizione finta usata solo nei test.',
        gallery_urls: ['/test/foto-1a.jpg', '/test/foto-1b.jpg'],
        created_at: '2026-05-10T10:00:00Z',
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
    private onlyFirst = false;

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
        const direction = ascending ? 1 : -1;
        this.rows = [...this.rows].sort((a, b) => String(a[column]).localeCompare(String(b[column])) * direction);
        return this;
    }

    single() {
        this.onlyFirst = true;
        return this;
    }

    then<R1 = FakeResult, R2 = never>(
        onFulfilled?: ((value: FakeResult) => R1 | PromiseLike<R1>) | null,
        onRejected?: ((reason: unknown) => R2 | PromiseLike<R2>) | null,
    ): PromiseLike<R1 | R2> {
        return Promise.resolve(this.result()).then(onFulfilled, onRejected);
    }

    private result(): FakeResult {
        if (!this.onlyFirst) return { data: this.rows, error: null };
        const first = this.rows[0];
        return first
            ? { data: first, error: null }
            : { data: null, error: { message: 'Nessuna riga trovata (mock)' } };
    }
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
