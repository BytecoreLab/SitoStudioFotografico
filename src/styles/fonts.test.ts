import { describe, expect, it } from 'vitest';
import fontsCss from './fonts.css?raw';
import indexHtml from '../../index.html?raw';
import mainTsx from '../main.tsx?raw';

// Ogni src: url(...) dichiarato nei @font-face
const fontUrls = [...fontsCss.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)].map(match => match[1]);

describe('i font sono serviti dal sito stesso (ADR-001 §4)', () => {
    it('fonts.css dichiara Playfair e Jost', () => {
        expect(fontsCss).toContain("font-family: 'Playfair Variable'");
        expect(fontsCss).toContain("font-family: 'Jost Variable'");
    });

    it('ogni file arriva da un pacchetto Fontsource, nessuno da un server esterno', () => {
        expect(fontUrls.length).toBeGreaterThan(0);
        for (const url of fontUrls) {
            expect(url).toMatch(/^@fontsource-variable\//);
            expect(url).not.toMatch(/^https?:/);
        }
    });

    it('solo il sottoinsieme latino', () => {
        for (const url of fontUrls) {
            expect(url).toMatch(/-latin-[a-z]+-(normal|italic)\.woff2$/);
        }
    });

    it('nessun collegamento a Google Fonts nella pagina, nei font o in main.tsx', () => {
        for (const source of [indexHtml, fontsCss, mainTsx]) {
            expect(source).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
        }
    });

    it('main.tsx importa i font una volta sola', () => {
        expect(mainTsx.match(/styles\/fonts\.css/g)).toHaveLength(1);
    });
});
