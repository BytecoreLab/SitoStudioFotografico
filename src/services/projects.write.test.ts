// Le scritture di projects.ts (TASK-010). Le letture le prova projects.test.ts (TASK-009).
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createProject, deleteProject, toRow, updateProject } from './projects';
import { installFakeProjectWrites, restoreSupabaseFrom, writeFailure, writes } from '../test/fakeProjectWrites';

beforeEach(installFakeProjectWrites);
afterEach(restoreSupabaseFrom);

describe('toRow', () => {
    it('scrive solo le chiavi presenti', () => {
        expect(toRow({ featured: true })).toEqual({ featured: true });
    });

    it('il testo facoltativo vuoto o undefined diventa null, così il campo si svuota davvero', () => {
        expect(toRow({ location: '   ', intro: undefined, event_date: '' })).toEqual({ location: null, intro: null, event_date: null });
    });

    it('i crediti diventano un array di { role, name } senza chiavi in più', () => {
        const fromForm = [{ key: 'credito-1', role: ' Fiori ', name: 'Fioraio' }];
        expect(toRow({ credits: fromForm })).toEqual({ credits: [{ role: 'Fiori', name: 'Fioraio' }] });
    });
});

describe('updateProject', () => {
    it('con due crediti invia credits come array di due elementi, sulla riga giusta', async () => {
        await updateProject('progetto-finto-1', {
            credits: [{ role: 'Location', name: 'Villa di prova' }, { role: 'Abito', name: 'Atelier di prova' }],
        });
        expect(writes.update).toHaveBeenCalledTimes(1);
        const [row, id] = writes.update.mock.calls[0];
        expect(id).toBe('progetto-finto-1');
        expect(Array.isArray(row.credits)).toBe(true);
        expect(row.credits).toHaveLength(2);
    });

    it('un patch vuoto non chiama Supabase', async () => {
        await updateProject('progetto-finto-1', {});
        expect(writes.update).not.toHaveBeenCalled();
    });

    it("lancia un Error con il messaggio di Supabase se l'aggiornamento fallisce", async () => {
        writeFailure.error = { message: 'permesso negato (mock)' };
        await expect(updateProject('progetto-finto-1', { featured: true })).rejects.toThrow('permesso negato (mock)');
    });
});

describe('createProject e deleteProject', () => {
    it('createProject inserisce una riga con i campi nuovi', async () => {
        await createProject({
            title: 'Nuovo',
            category: 'Matrimoni',
            cover_url: '/test/c.jpg',
            gallery_urls: [],
            location: undefined,
            credits: [],
            featured: true,
            sort_order: 2,
        });
        expect(writes.insert).toHaveBeenCalledWith([
            { title: 'Nuovo', category: 'Matrimoni', cover_url: '/test/c.jpg', gallery_urls: [], location: null, credits: [], featured: true, sort_order: 2 },
        ]);
    });

    it('deleteProject elimina la riga con quell id', async () => {
        await deleteProject('progetto-finto-2');
        expect(writes.delete).toHaveBeenCalledWith('progetto-finto-2');
    });
});
