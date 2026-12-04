import { describe, expect, it } from 'vitest';
// ?raw: Vite consegna il file come testo, così il test legge i valori veri di tokens.css
import tokensCss from './tokens.css?raw';
import { contrastRatio, readColorTokens } from '../test/contrast';

const tokens = readColorTokens(tokensCss);

describe('il calcolo del contrasto', () => {
    it('dà i valori noti di WCAG', () => {
        expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
        expect(contrastRatio('#FFFFFF', '#FFFFFF')).toBeCloseTo(1, 5);
        // l'ordine dei colori non conta
        expect(contrastRatio('#FFFFFF', '#000000')).toBeCloseTo(21, 5);
    });
});

describe('i contrasti del design system (ADR-001 §5)', () => {
    it('--gold-text su --bg-primary arriva almeno a 4,5:1', () => {
        expect(tokens['gold-text'], '--gold-text manca in tokens.css').toBeDefined();
        expect(tokens['bg-primary'], '--bg-primary manca in tokens.css').toBeDefined();
        expect(contrastRatio(tokens['gold-text'], tokens['bg-primary'])).toBeGreaterThanOrEqual(4.5);
    });

    // Le altre coppie che le regole dell'ADR promettono: se un colore cambia, il test lo dice
    it.each([
        ['gold-text', 'bg-secondary', 'oro per testo sulla salvia chiarissima'],
        ['gold', 'bg-dark', 'oro su fondo scuro'],
        ['text-primary', 'bg-sage', 'antracite sulla salvia'],
        ['text-primary', 'bg-sage-deep', 'antracite sulla salvia piena'],
        ['text-on-sage-soft', 'bg-sage', 'testo secondario sulla salvia chiara'],
        ['text-secondary', 'bg-primary', 'testo secondario sul chiaro'],
    ])('--%s su --%s (%s) arriva almeno a 4,5:1', (foreground, background) => {
        expect(contrastRatio(tokens[foreground], tokens[background])).toBeGreaterThanOrEqual(4.5);
    });

    it('l\'oro decorativo sul chiaro NON basta per il testo: per questo esiste --gold-text', () => {
        expect(contrastRatio(tokens.gold, tokens['bg-primary'])).toBeLessThan(4.5);
    });
});
