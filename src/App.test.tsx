import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import App from './App';
import { supabase } from './services/supabaseClient';
import { fakeProjects, supabase as fakeSupabase } from './test/supabaseMock';
import { renderWithRouter } from './test/render';

// Ogni pagina pubblica, con il titolo (h1) che deve mostrare.
// Se un titolo cambia per scelta, si aggiorna qui; se cambia per sbaglio, il test lo dice.
const publicRoutes = [
    { route: '/', title: /emozioni da/i },
    { route: '/progetti', title: /racconti in evidenza/i },
    { route: '/studio', title: /i servizi/i },
    { route: '/about', title: /michele/i },
    { route: '/contatti', title: /contatti/i },
    { route: '/party', title: /party corner/i },
];

describe('test di fumo: le route pubbliche', () => {
    it.each(publicRoutes)('$route si monta e mostra il suo titolo', async ({ route, title }) => {
        renderWithRouter(<App />, { route });

        // Il titolo giusto, e uno solo: se la route mostrasse un'altra pagina, il nome non tornerebbe
        const heading = await screen.findByRole('heading', { level: 1, name: title });
        expect(heading).toBeInTheDocument();
        expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    });
});

describe('i dati arrivano solo dal mock di Supabase', () => {
    it('le pagine ricevono il client finto, non quello vero', () => {
        expect(supabase).toBe(fakeSupabase);
    });

    it('/progetti mostra i racconti finti del mock', async () => {
        renderWithRouter(<App />, { route: '/progetti' });

        for (const project of fakeProjects) {
            expect(await screen.findByRole('heading', { level: 2, name: project.title })).toBeInTheDocument();
        }
        expect(fakeSupabase.from).toHaveBeenCalledWith('projects');
    });
});
