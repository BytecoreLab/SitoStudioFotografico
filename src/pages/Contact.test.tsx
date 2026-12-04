import { describe, expect, it, vi } from 'vitest';
import { screen, within } from '@testing-library/react';
import Contact from './Contact';
import { renderWithRouter } from '../test/render';
import { services } from '../content/services';

// Qui siteConfig è sempre «senza contatti», qualunque cosa ci sia nel file vero:
// il test resta valido anche quando Michele avrà dato telefono ed email.
vi.mock('../content/site', async importOriginal => ({
    ...(await importOriginal<typeof import('../content/site')>()),
    siteConfig: { name: 'Studio di prova', claim: 'Frase di prova', area: 'Zona di prova' },
}));

describe('Contatti senza dati di contatto', () => {
    it('non mostra la colonna Informazioni, gli orari né i social', () => {
        renderWithRouter(<Contact />);

        expect(screen.queryByText('Informazioni')).not.toBeInTheDocument();
        expect(screen.queryByText('Orari')).not.toBeInTheDocument();
        expect(screen.queryByRole('link', { name: /instagram|facebook/i })).not.toBeInTheDocument();
    });

    it('il modulo resta, con un servizio per ogni voce di services.ts', () => {
        renderWithRouter(<Contact />);

        const select = screen.getByRole('combobox');
        for (const service of services) {
            expect(within(select).getByRole('option', { name: service.title })).toHaveValue(service.id);
        }
        // Le opzioni sono i servizi più «Seleziona un servizio»
        expect(within(select).getAllByRole('option')).toHaveLength(services.length + 1);
    });
});
