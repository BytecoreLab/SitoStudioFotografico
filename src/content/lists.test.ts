import { describe, expect, it } from 'vitest';
import { faqItems } from './faq';
import { hasPressMentions, type PressMention } from './press';
import { services } from './services';
import { hasTestimonials, type Testimonial } from './testimonials';

describe('testimonianze', () => {
    it('con testimonials vuoto hasTestimonials restituisce false', () => {
        expect(hasTestimonials([])).toBe(false);
    });

    it('basta una testimonianza con il consenso perché restituisca true', () => {
        const one: Testimonial[] = [{ quote: 'Parole di prova', author: 'Coppia di prova', consent: true }];
        expect(hasTestimonials(one)).toBe(true);
    });
});

describe('pubblicazioni', () => {
    it('con la lista vuota hasPressMentions restituisce false', () => {
        expect(hasPressMentions([])).toBe(false);
    });

    it('con una pubblicazione restituisce true', () => {
        const one: PressMention[] = [{ outlet: 'Rivista di prova' }];
        expect(hasPressMentions(one)).toBe(true);
    });
});

describe('servizi', () => {
    it('ogni id compare una sola volta', () => {
        const ids = services.map(service => service.id);
        expect(new Set(ids).size).toBe(ids.length);
    });

    it('nessun servizio parla di drone', () => {
        for (const service of services) {
            expect(`${service.title} ${service.text}`).not.toMatch(/dron/i);
        }
    });
});

describe('FAQ', () => {
    it('ogni domanda ha un id unico', () => {
        const ids = faqItems.map(item => item.id);
        expect(new Set(ids).size).toBe(ids.length);
    });

    it('una domanda senza risposta è segnata come provvisoria', () => {
        for (const item of faqItems) {
            if (!item.answer) expect(item.provisional).toBe(true);
        }
    });
});
