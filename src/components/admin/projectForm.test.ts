import { describe, expect, it } from 'vitest';
import type { Project } from '../../services/projects';
import { detailsFormFrom, emptyDetailsForm, newCreditRow, readDetailsForm } from './projectForm';

const project: Project = {
    id: 'progetto-di-prova',
    title: 'Prova',
    category: 'Matrimoni',
    cover_url: '/test/copertina.jpg',
    description: null,
    gallery_urls: [],
    created_at: '2026-05-10T10:00:00Z',
    location: 'Villa di prova',
    event_date: '2026-06-12',
    intro: 'Introduzione di prova.',
    credits: [{ role: 'Fiori', name: 'Fioraio di prova' }],
    featured: true,
    sort_order: 3,
};

describe('projectForm', () => {
    it('un progetto aperto e riletto senza modifiche dà gli stessi dati: niente va perso', () => {
        const read = readDetailsForm(detailsFormFrom(project));
        expect(read).toEqual({
            ok: true,
            details: {
                location: 'Villa di prova',
                event_date: '2026-06-12',
                intro: 'Introduzione di prova.',
                credits: [{ role: 'Fiori', name: 'Fioraio di prova' }],
                featured: true,
                sort_order: 3,
            },
        });
    });

    it('il modulo vuoto ha i valori predefiniti del database', () => {
        expect(readDetailsForm(emptyDetailsForm())).toEqual({
            ok: true,
            details: { location: undefined, event_date: undefined, intro: undefined, credits: [], featured: false, sort_order: 0 },
        });
    });

    it('toglie gli spazi, salta le righe di credito vuote e tiene le altre in ordine', () => {
        const form = {
            ...emptyDetailsForm(),
            location: '  Caserta  ',
            credits: [newCreditRow(' Location ', ' Tenuta '), newCreditRow('', '  '), newCreditRow('Abito', 'Atelier')],
        };
        const read = readDetailsForm(form);
        expect(read.ok && read.details.location).toBe('Caserta');
        expect(read.ok && read.details.credits).toEqual([
            { role: 'Location', name: 'Tenuta' },
            { role: 'Abito', name: 'Atelier' },
        ]);
    });

    it('una riga con il ruolo ma senza nome è un errore che dice quale riga', () => {
        const read = readDetailsForm({ ...emptyDetailsForm(), credits: [newCreditRow('Fiori', 'Fioraio'), newCreditRow('Musica', '')] });
        expect(read).toEqual({ ok: false, error: 'Errore: al credito 2 manca il nome.' });
    });

    it("l'ordine vuoto vale 0; un ordine non intero è un errore", () => {
        expect(readDetailsForm({ ...emptyDetailsForm(), sort_order: '' })).toMatchObject({ ok: true, details: { sort_order: 0 } });
        expect(readDetailsForm({ ...emptyDetailsForm(), sort_order: '1.5' }).ok).toBe(false);
        expect(readDetailsForm({ ...emptyDetailsForm(), sort_order: 'primo' }).ok).toBe(false);
    });

    it('ogni riga di credito ha una chiave diversa', () => {
        expect(newCreditRow().key).not.toBe(newCreditRow().key);
    });
});
