import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import Seo from './Seo';
import { renderWithRouter } from '../test/render';

/** Il valore di un <meta> nella <head>, cercato per name o per property */
function meta(key: string): string | null {
    const tag = document.head.querySelector(`meta[name="${key}"], meta[property="${key}"]`);
    return tag?.getAttribute('content') ?? null;
}

describe('Seo', () => {
    it('mette titolo e descrizione nella <head>, con il nome dello studio nel titolo', () => {
        renderWithRouter(<Seo title="Portfolio" description="I racconti dello studio." />);

        expect(document.title).toBe('Portfolio · Michele De Marco');
        expect(meta('description')).toBe('I racconti dello studio.');
    });

    it("scrive i tag Open Graph con indirizzi completi e l'immagine dello studio di riserva", () => {
        renderWithRouter(<Seo title="Contatti" description="Scrivimi." />, { route: '/contatti' });
        const origin = window.location.origin;

        expect(meta('og:title')).toBe('Contatti · Michele De Marco');
        expect(meta('og:description')).toBe('Scrivimi.');
        expect(meta('og:locale')).toBe('it_IT');
        expect(meta('og:url')).toBe(`${origin}/contatti`);
        expect(meta('og:image')).toBe(`${origin}/og-image.jpg`);
    });

    it("usa l'immagine passata, anche se è già un indirizzo completo", () => {
        renderWithRouter(<Seo title="Un racconto" description="." image="https://cdn.example.test/copertina.jpg" />);

        expect(meta('og:image')).toBe('https://cdn.example.test/copertina.jpg');
    });

    it('chiede di non indicizzare solo quando glielo si dice', () => {
        const { unmount } = renderWithRouter(<Seo title="Pubblica" description="." />);
        expect(meta('robots')).toBeNull();
        unmount();

        renderWithRouter(<Seo title="Riservata" description="." noindex />);
        expect(meta('robots')).toBe('noindex');
    });

    it("funziona anche fuori da un Router, con l'indirizzo del browser", () => {
        render(<Seo title="Da sola" description="Montata senza Router." />);

        expect(document.title).toBe('Da sola · Michele De Marco');
        expect(meta('og:url')).toBe(`${window.location.origin}${window.location.pathname}`);
    });

    it('quando la pagina si smonta, i suoi tag spariscono dalla <head>', () => {
        const { unmount } = renderWithRouter(<Seo title="Di passaggio" description="Temporanea." />);
        unmount();

        expect(document.head.querySelector('title')).toBeNull();
        expect(meta('description')).toBeNull();
    });
});
