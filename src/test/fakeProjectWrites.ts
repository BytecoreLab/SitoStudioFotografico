// Scritture finte sulla tabella projects, per i test della dashboard admin e di projects.ts (TASK-010).
// Il mock condiviso (supabaseMock.ts) sa solo leggere: qui, solo per i test che lo chiedono,
// alle sue query si aggiungono insert, update e delete, che non cambiano i dati ma registrano che cosa ricevono.
// Uso: installFakeProjectWrites() in beforeEach e restoreSupabaseFrom() in afterEach.
import { vi } from 'vitest';
import { supabase as fakeSupabase } from './supabaseMock';

type Result = { data: unknown; error: { message: string } | null };

/** Che cosa è stato chiesto di scrivere: un test chiede, per esempio, writes.update.mock.calls[0][0]. */
export const writes = {
    insert: vi.fn((rows: unknown[]) => rows),
    update: vi.fn((row: Record<string, unknown>, id: unknown) => ({ row, id })),
    delete: vi.fn((id: unknown) => id),
};

/** Se un test la riempie, le scritture rispondono con questo errore (come farebbe Supabase). */
export const writeFailure: { error: { message: string } | null } = { error: null };

// La risposta di update/delete: { data: [la riga toccata] } come con .select('id')
function changed(id: unknown): PromiseLike<Result> {
    return Promise.resolve(writeFailure.error ? { data: null, error: writeFailure.error } : { data: [{ id }], error: null });
}

const defaultFrom = fakeSupabase.from.getMockImplementation();

export function installFakeProjectWrites(): void {
    if (!defaultFrom) throw new Error('supabaseMock.from non ha un\'implementazione di base');
    writeFailure.error = null;
    fakeSupabase.from.mockImplementation((table: string) => {
        const query = defaultFrom(table);
        if (table !== 'projects') return query;
        return Object.assign(query, {
            insert: (rows: unknown[]) => {
                writes.insert(rows);
                return Promise.resolve({ data: null, error: writeFailure.error });
            },
            update: (row: Record<string, unknown>) => ({
                eq: (_column: string, id: unknown) => ({
                    select: () => {
                        writes.update(row, id);
                        return changed(id);
                    },
                }),
            }),
            delete: () => ({
                eq: (_column: string, id: unknown) => ({
                    select: () => {
                        writes.delete(id);
                        return changed(id);
                    },
                }),
            }),
        });
    });
}

/** Rimette il mock condiviso com'era: le implementazioni dei vi.fn non si azzerano da sole fra un test e l'altro. */
export function restoreSupabaseFrom(): void {
    if (defaultFrom) fakeSupabase.from.mockImplementation(defaultFrom);
}
