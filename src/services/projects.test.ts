// Test di src/services/projects.ts con il client Supabase finto (src/test/supabaseMock.ts).
import { describe, expect, it } from 'vitest';
import { supabase } from './supabaseClient';
import { getByCategory, getFeatured, getLatest, getProject, getProjects, getSiblings, toProject } from './projects';

const ids = (projects: { id: string }[]) => projects.map(project => project.id);

describe('getFeatured', () => {
    it('tiene solo featured = true e ordina per sort_order crescente', async () => {
        const featured = await getFeatured();

        // progetto-finto-2 non è in evidenza; il 3 ha sort_order 1, l'1 ha sort_order 2
        expect(ids(featured)).toEqual(['progetto-finto-3', 'progetto-finto-1']);
        expect(featured.every(project => project.featured)).toBe(true);
        expect(supabase.from).toHaveBeenCalledWith('projects');
    });
});

describe('toProject: un progetto senza i campi nuovi', () => {
    it('viene mappato con valori vuoti, senza errori', () => {
        // Com'è oggi una riga caricata prima della migrazione
        const project = toProject({
            id: 'vecchio',
            title: 'Progetto vecchio',
            category: 'Matrimoni',
            cover_url: '/test/vecchio.jpg',
            description: null,
            gallery_urls: null,
            created_at: '2026-01-01T00:00:00Z',
        });

        expect(project.location).toBeUndefined();
        expect(project.event_date).toBeUndefined();
        expect(project.intro).toBeUndefined();
        expect(project.credits).toEqual([]);
        expect(project.featured).toBe(false);
        expect(project.sort_order).toBe(0);
        expect(project.gallery_urls).toEqual([]);
        expect(project.description).toBeNull();
    });

    it('con le colonne nuove a null (dopo la migrazione) dà gli stessi valori vuoti', () => {
        const project = toProject({ id: 'x', location: null, intro: '   ', credits: null, featured: null, sort_order: null });

        expect(project.location).toBeUndefined();
        expect(project.intro).toBeUndefined();
        expect(project.credits).toEqual([]);
        expect(project.featured).toBe(false);
        expect(project.sort_order).toBe(0);
    });

    it('scarta i crediti senza ruolo o nome di testo e tiene quelli buoni', () => {
        const project = toProject({
            id: 'x',
            credits: [{ role: 'Musica', name: 'Band di prova' }, { role: 'Fiori' }, 'stringa', null],
        });

        expect(project.credits).toEqual([{ role: 'Musica', name: 'Band di prova' }]);
    });
});

describe('le altre letture', () => {
    it('getProjects ordina per sort_order, poi dal più recente', async () => {
        // 3 (ordine 1), 1 (ordine 2), 2 (senza ordine: dopo la migrazione varrà 0, qui manca e va in fondo)
        expect(ids(await getProjects())).toEqual(['progetto-finto-3', 'progetto-finto-1', 'progetto-finto-2']);
    });

    it('getProject restituisce il progetto mappato, o null se non esiste', async () => {
        const project = await getProject('progetto-finto-1');
        expect(project?.location).toBe('Villa di prova');
        expect(project?.credits).toEqual([{ role: 'Location', name: 'Villa di prova' }]);

        expect(await getProject('non-esiste')).toBeNull();
    });

    it('getLatest(n) dà gli n più recenti per data di caricamento', async () => {
        expect(ids(await getLatest(2))).toEqual(['progetto-finto-1', 'progetto-finto-2']);
    });

    it('getByCategory filtra per nome della categoria', async () => {
        expect(ids(await getByCategory('Matrimoni'))).toEqual(['progetto-finto-3', 'progetto-finto-1']);
        expect(await getByCategory('Categoria che non c’è')).toEqual([]);
    });

    it('getSiblings dà il precedente e il successivo nell’ordine di getProjects', async () => {
        const middle = await getSiblings('progetto-finto-1');
        expect(middle.prev?.id).toBe('progetto-finto-3');
        expect(middle.next?.id).toBe('progetto-finto-2');

        const first = await getSiblings('progetto-finto-3');
        expect(first.prev).toBeUndefined();

        expect(await getSiblings('non-esiste')).toEqual({});
    });

    it('se Supabase risponde con un errore, la funzione lancia un Error', async () => {
        const broken = {
            select: () => broken,
            order: () => broken,
            then: (resolve: (value: unknown) => unknown) =>
                Promise.resolve({ data: null, error: { message: 'column projects.sort_order does not exist' } }).then(resolve),
        };
        // Solo per questa chiamata from() restituisce una query che fallisce
        (supabase.from as unknown as { mockReturnValueOnce: (value: unknown) => void }).mockReturnValueOnce(broken);

        await expect(getProjects()).rejects.toThrow(/sort_order does not exist/);
    });
});
