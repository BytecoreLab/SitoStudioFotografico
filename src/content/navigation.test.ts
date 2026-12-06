import { describe, expect, it } from 'vitest';
import { CONTACT_PATH, navLinks } from './navigation';

describe('navLinks: l\'elenco unico delle pagine', () => {
    it('ha tutte le pagine, nell\'ordine dei menu', () => {
        expect(navLinks.map(link => link.label)).toEqual([
            'Home', 'Portfolio', 'Lo Studio', 'Chi Sono', 'FAQ', 'Party Corner', 'Contatti',
        ]);
    });

    it('ogni indirizzo è assoluto e compare una sola volta', () => {
        const paths = navLinks.map(link => link.path);
        expect(paths.every(path => path.startsWith('/'))).toBe(true);
        expect(new Set(paths).size).toBe(paths.length);
    });

    it('Contatti è nell\'elenco con l\'indirizzo del pulsante', () => {
        expect(navLinks.find(link => link.label === 'Contatti')?.path).toBe(CONTACT_PATH);
    });
});
