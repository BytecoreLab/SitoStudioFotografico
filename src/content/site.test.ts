import { describe, expect, it } from 'vitest';
import { contactChannels, siteConfig, socialLinks, type SiteConfig } from './site';

// I dati di esempio che il sito mostrava in /contatti (docs/PAGES_AUDIT.md).
// Non devono tornare. Se Michele conferma che uno di questi è vero, toglilo da qui.
const knownPlaceholders = [
    '333 123 4567',
    '3331234567',
    'info@micheledemarco.it',
    'Via Roma 12',
    'Lun – Ven: 9:00 – 18:00',
    'Sab: 10:00 – 14:00',
];

// https://instagram.com o https://www.facebook.com/ da soli: la home del social, non un profilo
const genericSocialUrl = /^https?:\/\/(www\.)?(instagram|facebook)\.com\/?$/;

describe('siteConfig: niente dati di esempio', () => {
    it('nessun campo facoltativo contiene un numero, una email o un indirizzo segnaposto', () => {
        const optionalValues = [
            siteConfig.email,
            siteConfig.phone,
            siteConfig.address,
            ...(siteConfig.hours ?? []),
            siteConfig.vatNumber,
            siteConfig.instagramUrl,
            siteConfig.facebookUrl,
        ].filter(value => value !== undefined);

        for (const value of optionalValues) {
            for (const placeholder of knownPlaceholders) {
                expect(value).not.toContain(placeholder);
            }
        }
    });

    it('i link social, se ci sono, portano a un profilo e non alla home del social', () => {
        for (const url of [siteConfig.instagramUrl, siteConfig.facebookUrl]) {
            if (url !== undefined) expect(url).not.toMatch(genericSocialUrl);
        }
    });
});

describe('nessun dato di esempio nel codice', () => {
    // Vite legge come testo ('?raw') ogni file .ts e .tsx di src, tranne i test (che li citano apposta)
    const sources = import.meta.glob<string>(['/src/**/*.{ts,tsx}', '!/src/**/*.test.{ts,tsx}'], {
        query: '?raw',
        import: 'default',
        eager: true,
    });

    it('legge davvero i file di src', () => {
        // Senza questo controllo, una lista vuota farebbe passare i test qui sotto senza guardare niente
        expect(Object.keys(sources)).toContain('/src/pages/Contact.tsx');
    });

    it.each(knownPlaceholders)('«%s» non compare in nessun file', placeholder => {
        const filesWithPlaceholder = Object.entries(sources)
            .filter(([, text]) => text.includes(placeholder))
            .map(([path]) => path);
        expect(filesWithPlaceholder).toEqual([]);
    });

    it('nessun link alla sola home di Instagram o Facebook', () => {
        const genericLinkInCode = /["'`]https?:\/\/(www\.)?(instagram|facebook)\.com\/?["'`]/;
        const filesWithGenericLink = Object.entries(sources)
            .filter(([, text]) => genericLinkInCode.test(text))
            .map(([path]) => path);
        expect(filesWithGenericLink).toEqual([]);
    });
});

describe('contactChannels e socialLinks', () => {
    // Un siteConfig di prova con i soli campi obbligatori
    const empty: SiteConfig = { name: 'Studio di prova', claim: 'Frase di prova', area: 'Zona di prova' };

    it('senza dati non restituiscono nulla, così la pagina non mostra righe vuote', () => {
        expect(contactChannels(empty)).toEqual([]);
        expect(socialLinks(empty)).toEqual([]);
    });

    it('un campo vuoto o di soli spazi conta come mancante', () => {
        expect(contactChannels({ ...empty, phone: '', email: '   ' })).toEqual([]);
    });

    it('il telefono diventa un link tel: con le sole cifre', () => {
        const [phone] = contactChannels({ ...empty, phone: '+39 000 000 0000' });
        expect(phone).toEqual({ id: 'phone', label: 'Telefono', value: '+39 000 000 0000', href: 'tel:+390000000000' });
    });

    it("mostra solo i canali presenti, nell'ordine telefono, email, indirizzo", () => {
        const channels = contactChannels({ ...empty, address: 'Indirizzo di prova', email: 'prova@example.test' });
        expect(channels.map(channel => channel.id)).toEqual(['email', 'address']);
        expect(channels[0].href).toBe('mailto:prova@example.test');
        expect(channels[1].href).toBeUndefined();
    });

    it('restituisce solo i social presenti', () => {
        const links = socialLinks({ ...empty, instagramUrl: 'https://www.instagram.com/profilo_di_prova/' });
        expect(links).toEqual([{ id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/profilo_di_prova/' }]);
    });
});
