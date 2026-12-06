/// <reference types="node" />
// Controlla i file che il browser e i motori di ricerca leggono senza passare da React (TASK-011):
// index.html, robots.txt, sitemap.xml e le icone. Li legge dal disco, come assets.test.ts.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { categories } from './categories';
import { navLinks } from './navigation';
import { defaultMeta, fullTitle, pageMeta } from './seo';

const read = (...parts: string[]) => readFileSync(join(process.cwd(), ...parts), 'utf8');
const indexHtml = new DOMParser().parseFromString(read('index.html'), 'text/html');
const sitemap = read('public', 'sitemap.xml');
const robots = read('public', 'robots.txt');

/** I percorsi dentro <loc>: «https://dominio/progetti» → «/progetti» */
const sitemapPaths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, loc]) => new URL(loc).pathname);

describe('index.html', () => {
    it("dichiara la lingua italiana: lang='it'", () => {
        expect(indexHtml.documentElement.getAttribute('lang')).toBe('it');
    });

    it('non ha più tracce del template di Vite nel titolo e nelle icone', () => {
        expect(indexHtml.title).not.toMatch(/sito-studio-react|vite/i);
        const icons = [...indexHtml.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]')];
        expect(icons.length).toBeGreaterThan(0);
        for (const icon of icons) {
            const href = icon.getAttribute('href') ?? '';
            expect(href).not.toMatch(/favicon\.svg|vite/i);
            // E il file c'è davvero in public/
            expect(existsSync(join(process.cwd(), 'public', href))).toBe(true);
        }
        expect(existsSync(join(process.cwd(), 'public', 'favicon.svg'))).toBe(false);
    });

    it('ha titolo e descrizione uguali a quelli della Home in src/content/seo.ts', () => {
        expect(indexHtml.title).toBe(defaultMeta.title);
        const description = indexHtml.querySelector('meta[name="description"]')?.getAttribute('content');
        expect(description).toBe(defaultMeta.description);
    });

    it("ha l'immagine di anteprima, e il file esiste", () => {
        const image = indexHtml.querySelector('meta[property="og:image"]')?.getAttribute('content') ?? '';
        expect(existsSync(join(process.cwd(), 'public', image))).toBe(true);
    });

    it('segna con data-static-seo tutti i metadati che main.tsx toglie quando parte l\'app', () => {
        const seoTags = indexHtml.head.querySelectorAll('title, meta[name="description"], meta[property^="og:"], meta[name^="twitter:"]');
        for (const tag of seoTags) {
            expect(tag.hasAttribute('data-static-seo'), tag.outerHTML).toBe(true);
        }
    });
});

describe('sitemap.xml e robots.txt', () => {
    const publicPaths = [...navLinks.map(link => link.path), ...categories.map(c => `/categoria/${c.slug}`)];

    it.each(publicPaths)('la sitemap contiene %s', path => {
        expect(sitemapPaths).toContain(path);
    });

    it('contiene /faq, anche se la pagina arriva con TASK-020', () => {
        expect(sitemapPaths).toContain('/faq');
    });

    it('non contiene le pagine riservate né indirizzi in più', () => {
        expect(sitemapPaths).not.toContain('/login');
        expect(sitemapPaths).not.toContain('/admin');
        expect([...sitemapPaths].sort()).toEqual([...publicPaths].sort());
    });

    it('robots.txt indica la sitemap sullo stesso dominio e chiude login e admin', () => {
        const sitemapOrigin = new URL(sitemap.match(/<loc>(.*?)<\/loc>/)![1]).origin;
        expect(robots).toContain(`Sitemap: ${sitemapOrigin}/sitemap.xml`);
        expect(robots).toMatch(/^Disallow: \/login$/m);
        expect(robots).toMatch(/^Disallow: \/admin$/m);
    });
});

describe('titoli e descrizioni delle pagine', () => {
    const entries = Object.entries(pageMeta);

    it.each(entries)('%s: titolo sotto i 70 caratteri, descrizione fra 70 e 160', (_name, meta) => {
        expect(fullTitle(meta.title).length).toBeLessThanOrEqual(70);
        expect(meta.description.length).toBeGreaterThanOrEqual(70);
        expect(meta.description.length).toBeLessThanOrEqual(160);
    });

    it('nessuna pagina ha lo stesso titolo di un\'altra', () => {
        const titles = entries.map(([, meta]) => fullTitle(meta.title));
        expect(new Set(titles).size).toBe(titles.length);
    });
});
