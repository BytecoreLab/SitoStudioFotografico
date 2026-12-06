import { afterEach, describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';
import Footer from './Footer';
import { navLinks } from '../content/navigation';
import { siteConfig } from '../content/site';
import { renderWithRouter } from '../test/render';

// siteConfig è un oggetto: per provare il footer con i campi pieni lo modifichiamo nel test
// e dopo ogni test lo rimettiamo com'era, così i test non si influenzano.
const originalConfig = { ...siteConfig };

afterEach(() => {
    Object.assign(siteConfig, originalConfig);
});

/** Gli indirizzi di tutti i link del footer */
function linkPaths(): string[] {
    return screen.getAllByRole('link').map(link => link.getAttribute('href') ?? '');
}

describe('Footer: link', () => {
    it('collega tutte le pagine pubbliche di navLinks', () => {
        renderWithRouter(<Footer />);
        const nav = screen.getByRole('navigation', { name: 'Pagine del sito' });

        for (const link of navLinks) {
            expect(within(nav).getByRole('link', { name: link.label })).toHaveAttribute('href', link.path);
        }
    });

    it('collega /privacy e /cookie-policy', () => {
        renderWithRouter(<Footer />);
        const legal = screen.getByRole('navigation', { name: 'Note legali' });

        expect(within(legal).getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy');
        expect(within(legal).getByRole('link', { name: 'Cookie' })).toHaveAttribute('href', '/cookie-policy');
    });

    it('ha il pulsante Scrivimi verso Contatti', () => {
        renderWithRouter(<Footer />);
        expect(screen.getByRole('link', { name: 'Scrivimi' })).toHaveAttribute('href', '/contatti');
    });

    it('segna la pagina in cui sei con aria-current, e la Home solo in Home', () => {
        renderWithRouter(<Footer />, { route: '/about' });
        const nav = screen.getByRole('navigation', { name: 'Pagine del sito' });

        expect(within(nav).getByRole('link', { name: 'Chi Sono' })).toHaveAttribute('aria-current', 'page');
        expect(within(nav).getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
    });

    it("non mostra più il link all'area admin", () => {
        renderWithRouter(<Footer />);
        expect(linkPaths()).not.toContain('/login');
        expect(screen.queryByText(/admin/i)).not.toBeInTheDocument();
    });
});

describe('Footer: campi facoltativi di siteConfig', () => {
    it('senza P.IVA e senza Instagram non li mostra', () => {
        siteConfig.vatNumber = undefined;
        siteConfig.instagramUrl = '   '; // solo spazi: conta come vuoto
        siteConfig.facebookUrl = undefined;
        renderWithRouter(<Footer />);

        expect(screen.queryByText(/P\.IVA/)).not.toBeInTheDocument();
        expect(linkPaths().some(href => href.includes('instagram'))).toBe(false);
        expect(screen.queryByRole('link', { name: /si apre in una nuova scheda/ })).not.toBeInTheDocument();
    });

    it('con P.IVA e Instagram li mostra (il test sopra non passa per caso)', () => {
        siteConfig.vatNumber = '01234567890';
        siteConfig.instagramUrl = 'https://www.instagram.com/profilo.di.prova/';
        renderWithRouter(<Footer />);

        expect(screen.getByText(/P\.IVA 01234567890/)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Instagram \(si apre/ })).toHaveAttribute('href', siteConfig.instagramUrl);
        expect(screen.getByRole('link', { name: /Seguimi su Instagram/ })).toHaveAttribute('rel', 'noopener noreferrer');
    });
});

describe('Footer: foto e stile', () => {
    it('mostra sei foto, ognuna con testo alternativo e caricamento lazy', () => {
        renderWithRouter(<Footer />);
        const grid = screen.getByRole('list', { name: 'Foto dello studio' });
        const photos = within(grid).getAllByRole('img');

        expect(photos).toHaveLength(6);
        for (const photo of photos) {
            expect(photo.getAttribute('alt')?.trim()).not.toBe('');
            expect(photo).toHaveAttribute('loading', 'lazy');
        }
    });

    it('non usa stili in linea', () => {
        const { container } = renderWithRouter(<Footer />);
        expect(container.querySelectorAll('[style]')).toHaveLength(0);
    });
});
