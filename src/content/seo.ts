// Titoli e descrizioni delle pagine (TASK-011): li legge il componente Seo, una pagina alla volta.
// Stanno tutti qui, come i testi in src/content: per cambiare come una pagina appare su Google
// o in un'anteprima di WhatsApp si cambia solo questo file.
//
// Regola di src/content: solo fatti verificati (nome, zona, servizi di src/content/services.ts).
// Lunghezze: titolo completo al massimo 70 caratteri, descrizione fra 70 e 160 (lo controlla seo.test.ts);
// oltre, Google taglia il testo con i puntini.

import { siteConfig } from './site';

/** Titolo e descrizione di una pagina, prima che Seo aggiunga il nome dello studio */
export interface PageMeta {
    /** Il titolo della pagina da solo, per esempio «Portfolio»: Seo lo trasforma in «Portfolio · Michele De Marco» */
    title: string;
    /** Una o due frasi: il testo grigio sotto il titolo nei risultati di Google */
    description: string;
}

/** Il titolo della Home e la descrizione di riserva: sono anche quelli scritti in index.html */
export const defaultMeta: PageMeta = {
    title: `${siteConfig.name} · Fotografo di matrimoni ed eventi in ${siteConfig.area}`,
    description: `${siteConfig.name}, fotografo di matrimoni, feste ed eventi in ${siteConfig.area}. ${siteConfig.claim}`,
};

/** L'immagine di anteprima quando si condivide un link (Open Graph): una copia web in public/, 1200×630 */
export const DEFAULT_OG_IMAGE = '/og-image.jpg';

/** Il separatore fra il titolo della pagina e il nome dello studio */
export const TITLE_SEPARATOR = ' · ';

export const pageMeta = {
    home: defaultMeta,
    projects: {
        title: 'Portfolio',
        description: 'I racconti di matrimoni, feste ed eventi fotografati da Michele De Marco: storie vere, scatto dopo scatto.',
    },
    studio: {
        title: 'Lo Studio e i servizi',
        description: 'Fotografia di matrimonio, videomaking, feste, eventi e servizi corporate: che cosa fa lo studio di Michele De Marco.',
    },
    about: {
        title: 'Chi Sono',
        description: `Michele De Marco, fotografo in ${siteConfig.area}: chi c'è dietro l'obiettivo e come racconta i giorni importanti.`,
    },
    contact: {
        title: 'Contatti',
        description: 'Scrivi a Michele De Marco per verificare la disponibilità per il tuo matrimonio, la tua festa o il tuo evento.',
    },
    party: {
        title: 'Party Corner',
        // Che cosa offre il Party Corner è ancora da chiedere a Michele (PAGES_AUDIT): la descrizione
        // non lo dice. La riscrive TASK-021 insieme alla pagina.
        description: `Party Corner, sul sito di Michele De Marco, fotografo di matrimoni, feste ed eventi in ${siteConfig.area}.`,
    },
    login: {
        title: 'Accesso riservato',
        description: "L'accesso all'area riservata dello studio di Michele De Marco, per chi gestisce i progetti del sito.",
    },
    admin: {
        title: 'Area riservata',
        description: "L'area riservata dello studio di Michele De Marco, per gestire i progetti del Portfolio.",
    },
    notFound: {
        title: 'Pagina non trovata',
        description: "L'indirizzo che hai aperto non porta a nessuna pagina del sito di Michele De Marco.",
    },
} satisfies Record<string, PageMeta>;

/** «Portfolio» → «Portfolio · Michele De Marco»; un titolo che contiene già il nome resta com'è */
export function fullTitle(title: string): string {
    return title.includes(siteConfig.name) ? title : `${title}${TITLE_SEPARATOR}${siteConfig.name}`;
}

/** Un indirizzo che inizia con / diventa completo (https://dominio/...): Open Graph vuole indirizzi assoluti */
export function absoluteUrl(path: string, origin: string): string {
    return new URL(path, origin).href;
}
