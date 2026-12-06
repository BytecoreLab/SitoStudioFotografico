import { describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';
import App from '../App';
import NotFound from './NotFound';
import { renderWithRouter } from '../test/render';

/** Controlla che la 404 sia sullo schermo, con il titolo atteso e i due link per ripartire */
async function expectNotFound(title: RegExp) {
    const heading = await screen.findByRole('heading', { level: 1, name: title });
    const page = heading.closest('section')!;

    expect(within(page).getByText(/errore 404/i)).toBeInTheDocument();
    expect(within(page).getByRole('link', { name: /torna alla home/i })).toHaveAttribute('href', '/');
    expect(within(page).getByRole('link', { name: /guarda il portfolio/i })).toHaveAttribute('href', '/progetti');
    // Una sola pagina: nessun altro h1 accanto
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
}

describe('NotFound come componente', () => {
    it('senza props mostra «Pagina non trovata» e il messaggio generico', async () => {
        renderWithRouter(<NotFound />);

        await expectNotFound(/pagina non trovata/i);
        expect(screen.getByText(/non porta a nessuna pagina/i)).toBeInTheDocument();
        expect(document.title).toBe('Pagina non trovata · Michele De Marco');
    });

    it('accetta titolo e messaggio', async () => {
        renderWithRouter(<NotFound title="Album sparito" message="Qui c'era un album." />);

        await expectNotFound(/album sparito/i);
        expect(screen.getByText("Qui c'era un album.")).toBeInTheDocument();
        expect(document.title).toBe('Album sparito · Michele De Marco');
    });

    it('chiede ai motori di ricerca di non indicizzarla', () => {
        renderWithRouter(<NotFound />);

        expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    });
});

describe('NotFound nel sito', () => {
    it('un indirizzo che non esiste mostra la 404 con i link a / e /progetti', async () => {
        renderWithRouter(<App />, { route: '/questa-pagina-non-esiste' });

        await expectNotFound(/pagina non trovata/i);
    });

    it('anche un indirizzo lungo e sbagliato, sotto una pagina vera', async () => {
        renderWithRouter(<App />, { route: '/studio/qualcosa/di/sbagliato' });

        await expectNotFound(/pagina non trovata/i);
    });

    it('un progetto che non esiste mostra la 404 «Progetto non trovato»', async () => {
        renderWithRouter(<App />, { route: '/progetti/progetto-inesistente' });

        await expectNotFound(/progetto non trovato/i);
        expect(document.title).toBe('Progetto non trovato · Michele De Marco');
    });

    it('una categoria che non esiste mostra la 404 «Categoria non trovata»', async () => {
        renderWithRouter(<App />, { route: '/categoria/inesistente' });

        await expectNotFound(/categoria non trovata/i);
    });
});
