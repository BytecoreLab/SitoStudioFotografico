// Le categorie del Portfolio: la barra «Vai a» di /progetti e le pagine /categoria/:slug
// leggono da qui, così i nomi e gli indirizzi non possono più andare fuori sincrono.
//
// La categoria «Video & Drone» è stata eliminata su richiesta dell'operatore (29 novembre 2026).

// Copia web già pronta di uno scatto dello studio (la stessa della striscia del Portfolio).
// La copertina definitiva la sceglie TASK-006 con l'operatore.
import coverMatrimoni from '../assets/web/galleria-2-velo-tramonto.jpg';

export type CategorySlug = 'matrimoni' | 'feste-ed-eventi';

export interface Category {
    /** L'ultima parte dell'indirizzo: /categoria/<slug> */
    slug: CategorySlug;
    /** Il nome come è salvato nella colonna «category» dei progetti su Supabase: deve coincidere lettera per lettera */
    name: string;
    /** La copia web della foto di copertina; manca finché TASK-006 non ne prepara una */
    cover?: string;
    description?: string;
}

export const categories: Category[] = [
    { slug: 'matrimoni', name: 'Matrimoni', cover: coverMatrimoni },
    // Copertina da preparare con TASK-006: le candidate (cover-feste.png, la cartella WeTransfer
    // «Feste ed Eventi») pesano da 1 a 8 MB e non entrano nel sito così come sono.
    { slug: 'feste-ed-eventi', name: 'Feste ed Eventi' },
];

/** La categoria con questo slug, oppure undefined se non esiste */
export function categoryBySlug(slug: string | undefined): Category | undefined {
    return categories.find(category => category.slug === slug);
}
