// Preparazione comune: Vitest esegue questo file prima di ogni file di test
// (è in "setupFiles" dentro vite.config.ts).
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, expect, vi } from 'vitest';

// 1. SUPABASE FINTO
// Chi importa src/services/supabaseClient riceve src/test/supabaseMock.ts.
// Così il file vero (che crea il client e legge .env.local) nei test non parte mai.
vi.mock('../services/supabaseClient', () => import('./supabaseMock'));

// 2. RETE BLOCCATA
// Se qualcosa prova comunque a usare fetch, la chiamata fallisce e il test diventa rosso (vedi afterEach).
const blockedFetch = vi.fn((input: RequestInfo | URL) =>
    Promise.reject(new Error(`Chiamata di rete bloccata nei test: ${String(input)}`)),
);
vi.stubGlobal('fetch', blockedFetch);

// 3. CIÒ CHE AL BROWSER FINTO (jsdom) MANCA

// matchMedia: Framer Motion lo usa per «riduci animazioni», Navbar e Projects per altre domande.
// Qui risponde sempre «no» (matches: false), come uno schermo largo senza preferenze.
vi.stubGlobal('matchMedia', vi.fn((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
})));

// IntersectionObserver: Framer Motion lo usa per whileInView («anima quando entra nello schermo»).
// Quello finto non avvisa mai: le animazioni restano ferme, ma gli elementi sono comunque nella pagina.
class FakeIntersectionObserver {
    readonly root = null;
    readonly rootMargin = '0px';
    readonly thresholds = [0];
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
        return [];
    }
}
vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);

// scrollTo: jsdom non sa scorrere la pagina (scrive un errore in console). ScrollToTop e IntroSplash lo chiamano.
vi.stubGlobal('scrollTo', vi.fn());

// elementsFromPoint: la Navbar lo usa per capire se sotto c'è una zona chiara o scura.
// jsdom non disegna la pagina, quindi «sotto non c'è niente».
document.elementsFromPoint = () => [];

// 4. DOPO OGNI TEST
afterEach(() => {
    // Smonta ciò che il test ha disegnato, così il test dopo parte da una pagina vuota
    cleanup();
    expect(blockedFetch, 'Un test ha provato a usare la rete: i dati devono arrivare dal mock').not.toHaveBeenCalled();
});
