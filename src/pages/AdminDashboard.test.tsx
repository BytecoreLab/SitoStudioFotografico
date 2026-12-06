// La dashboard admin con i campi nuovi dei progetti (TASK-010).
// Dentro un router perché la pagina usa <Seo> (TASK-011), che legge l'indirizzo.
// I dati arrivano dal mock condiviso; le scritture le registra src/test/fakeProjectWrites.ts.
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AdminDashboard from './AdminDashboard';
import { renderWithRouter } from '../test/render';
import { installFakeProjectWrites, restoreSupabaseFrom, writes } from '../test/fakeProjectWrites';

beforeEach(installFakeProjectWrites);
afterEach(restoreSupabaseFrom);

/** Apre «Gestisci Lavori» e restituisce la riga dell'elenco del progetto con quel titolo. */
async function openManageRow(title: string) {
    const user = userEvent.setup();
    renderWithRouter(<AdminDashboard />, { route: '/admin' });
    await user.click(screen.getByRole('button', { name: /Gestisci Lavori/ }));
    const heading = await screen.findByRole('heading', { name: title });
    // titolo → blocco del testo → riga dell'elenco
    const row = heading.parentElement?.parentElement;
    if (!row) throw new Error('Riga del progetto non trovata');
    return { user, row };
}

describe('AdminDashboard — campi nuovi dei progetti', () => {
    it('salvare un progetto con due crediti invia credits come array di due elementi', async () => {
        // progetto-finto-1 ha già un credito: se ne aggiunge un secondo
        const { user, row } = await openManageRow('Matrimonio di prova in villa');
        await user.click(within(row).getByRole('button', { name: 'MODIFICA' }));

        expect(screen.getByRole('textbox', { name: 'Ruolo del credito 1' })).toHaveValue('Location');
        await user.click(screen.getByRole('button', { name: '+ Aggiungi credito' }));
        // la riga nuova riceve il focus: si scrive subito il ruolo
        expect(screen.getByRole('textbox', { name: 'Ruolo del credito 2' })).toHaveFocus();
        await user.keyboard('Fiori');
        await user.type(screen.getByRole('textbox', { name: 'Nome del credito 2' }), 'Fioraio di prova');
        await user.click(screen.getByRole('button', { name: 'SALVA DETTAGLI' }));

        expect(writes.update).toHaveBeenCalledTimes(1);
        const [sent, id] = writes.update.mock.calls[0];
        expect(id).toBe('progetto-finto-1');
        expect(sent.credits).toEqual([
            { role: 'Location', name: 'Villa di prova' },
            { role: 'Fiori', name: 'Fioraio di prova' },
        ]);
        expect(await screen.findByText('Dettagli aggiornati!')).toBeInTheDocument();
    });

    it('aprire e salvare senza cambiare nulla rimanda gli stessi dati e non tocca galleria né descrizione', async () => {
        const { user, row } = await openManageRow('Matrimonio di prova in villa');
        await user.click(within(row).getByRole('button', { name: 'MODIFICA' }));
        await user.click(screen.getByRole('button', { name: 'SALVA DETTAGLI' }));

        const [sent] = writes.update.mock.calls[0];
        expect(sent).toEqual({
            title: 'Matrimonio di prova in villa',
            category: 'Matrimoni',
            location: 'Villa di prova',
            event_date: '2026-05-09',
            intro: 'Introduzione finta usata solo nei test.',
            credits: [{ role: 'Location', name: 'Villa di prova' }],
            featured: true,
            sort_order: 2,
        });
    });

    it("l'interruttore in evidenza dell'elenco aggiorna featured", async () => {
        // progetto-finto-2 è come un progetto caricato prima della migrazione: non in evidenza
        const { user, row } = await openManageRow('Festa di prova in giardino');
        const toggle = within(row).getByRole('switch', { name: 'In evidenza: Festa di prova in giardino' });
        expect(toggle).not.toBeChecked();

        await user.click(toggle);

        expect(writes.update).toHaveBeenCalledWith({ featured: true }, 'progetto-finto-2');
        expect(toggle).toBeChecked();
    });

    it("l'interruttore nel modulo di modifica cambia featured nel salvataggio", async () => {
        const { user, row } = await openManageRow('Festa di prova in giardino');
        await user.click(within(row).getByRole('button', { name: 'MODIFICA' }));
        await user.click(screen.getByRole('switch', { name: 'In evidenza in Home' }));
        await user.click(screen.getByRole('button', { name: 'SALVA DETTAGLI' }));

        expect(writes.update.mock.calls[0][0]).toMatchObject({ featured: true, credits: [], location: null });
    });

    it('un credito senza nome blocca il salvataggio e dice perché', async () => {
        const { user, row } = await openManageRow('Festa di prova in giardino');
        await user.click(within(row).getByRole('button', { name: 'MODIFICA' }));
        await user.click(screen.getByRole('button', { name: '+ Aggiungi credito' }));
        await user.keyboard('Musica');
        await user.click(screen.getByRole('button', { name: 'SALVA DETTAGLI' }));

        expect(screen.getByText('Errore: al credito 1 manca il nome.')).toBeInTheDocument();
        expect(writes.update).not.toHaveBeenCalled();
    });

    it("l'elenco mostra luogo, data e ordine quando ci sono", async () => {
        const { row } = await openManageRow('Matrimonio di prova in villa');
        expect(within(row).getByText('Villa di prova')).toBeInTheDocument();
        expect(within(row).getByText('09/05/2026')).toBeInTheDocument();
        expect(within(row).getByText('Ordine: 2')).toBeInTheDocument();
    });

    it('il modulo di caricamento ha i campi nuovi', () => {
        renderWithRouter(<AdminDashboard />, { route: '/admin' });
        for (const name of ['Luogo', "Data dell'evento", 'Introduzione', 'Ordine']) {
            expect(screen.getByLabelText(name)).toBeInTheDocument();
        }
        expect(screen.getByRole('switch', { name: 'In evidenza in Home' })).not.toBeChecked();
        expect(screen.getByRole('button', { name: '+ Aggiungi credito' })).toBeInTheDocument();
    });
});
