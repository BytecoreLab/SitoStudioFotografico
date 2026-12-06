import { afterEach, describe, expect, it } from 'vitest';
import { removeStaticSeoTags } from './staticSeo';

describe('removeStaticSeoTags', () => {
    afterEach(() => {
        document.head.innerHTML = '';
    });

    it('toglie solo i tag segnati con data-static-seo', () => {
        document.head.innerHTML = `
            <meta charset="UTF-8">
            <link rel="icon" href="/favicon.ico">
            <title data-static-seo>Titolo di base</title>
            <meta data-static-seo name="description" content="Descrizione di base">
            <meta data-static-seo property="og:title" content="Titolo di base">
        `;

        expect(removeStaticSeoTags()).toBe(3);
        expect(document.head.querySelector('title')).toBeNull();
        expect(document.head.querySelector('meta[name="description"]')).toBeNull();
        // Le icone e il charset restano
        expect(document.head.querySelector('link[rel="icon"]')).not.toBeNull();
        expect(document.head.querySelector('meta[charset]')).not.toBeNull();
    });

    it('se non trova niente non fa nulla', () => {
        expect(removeStaticSeoTags()).toBe(0);
    });
});
