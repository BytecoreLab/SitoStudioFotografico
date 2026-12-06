import { describe, expect, it } from 'vitest';
import { waitFor } from '@testing-library/react';
import App from './App';
import { fakeProjects } from './test/supabaseMock';
import { renderWithRouter } from './test/render';

// Ogni route e il titolo che deve comparire nella scheda del browser (TASK-011).
// I testi stanno in src/content/seo.ts: se uno cambia per scelta, si aggiorna anche qui.
const routes = [
    { route: '/', title: 'Michele De Marco · Fotografo di matrimoni ed eventi in Campania' },
    { route: '/progetti', title: 'Portfolio · Michele De Marco' },
    { route: '/studio', title: 'Lo Studio e i servizi · Michele De Marco' },
    { route: '/about', title: 'Chi Sono · Michele De Marco' },
    { route: '/contatti', title: 'Contatti · Michele De Marco' },
    { route: '/party', title: 'Party Corner · Michele De Marco' },
    { route: '/login', title: 'Accesso riservato · Michele De Marco' },
    { route: '/categoria/matrimoni', title: 'Matrimoni · Michele De Marco' },
    { route: '/categoria/feste-ed-eventi', title: 'Feste ed Eventi · Michele De Marco' },
    { route: `/progetti/${String(fakeProjects[0].id)}`, title: `${String(fakeProjects[0].title)} · Michele De Marco` },
    { route: '/indirizzo-sbagliato', title: 'Pagina non trovata · Michele De Marco' },
];

describe('ogni route imposta il suo titolo', () => {
    it.each(routes)('$route → «$title»', async ({ route, title }) => {
        renderWithRouter(<App />, { route });

        // Alcune pagine (progetto, categoria) aspettano i dati: il titolo arriva quando la pagina è pronta
        await waitFor(() => expect(document.title).toBe(title));
        // Un titolo solo e una descrizione sola nella <head>: niente doppioni
        expect(document.head.querySelectorAll('title')).toHaveLength(1);
        expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    });
});
