import { describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';
import App from '../App';
import { renderWithRouter } from '../test/render';
import { categories, categoryBySlug } from './categories';

describe('categoryBySlug', () => {
    it('trova una categoria che esiste', () => {
        expect(categoryBySlug('feste-ed-eventi')?.name).toBe('Feste ed Eventi');
    });

    it('restituisce undefined per uno slug sconosciuto', () => {
        expect(categoryBySlug('inesistente')).toBeUndefined();
        expect(categoryBySlug(undefined)).toBeUndefined();
    });

    it('la categoria Video & Drone non esiste più', () => {
        expect(categoryBySlug('video-drone')).toBeUndefined();
    });

    it('ogni slug compare una sola volta', () => {
        const slugs = categories.map(category => category.slug);
        expect(new Set(slugs).size).toBe(slugs.length);
    });
});

describe('Portfolio e CategoryView usano la stessa fonte', () => {
    it('la barra «Vai a» del Portfolio ha un link per ogni categoria, verso la sua pagina', async () => {
        renderWithRouter(<App />, { route: '/progetti' });

        const jumpBar = await screen.findByRole('navigation', { name: 'Categorie' });
        const links = within(jumpBar).getAllByRole('link');
        expect(links.map(link => link.textContent)).toEqual(categories.map(category => category.name));
        expect(links.map(link => link.getAttribute('href'))).toEqual(categories.map(category => `/categoria/${category.slug}`));
    });

    it.each(categories)('/categoria/$slug mostra il nome «$name»', async ({ slug, name }) => {
        renderWithRouter(<App />, { route: `/categoria/${slug}` });

        expect(await screen.findByRole('heading', { level: 1, name })).toBeInTheDocument();
    });
});
