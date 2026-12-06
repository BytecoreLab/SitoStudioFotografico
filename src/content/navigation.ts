// Le pagine del sito, in un solo elenco: lo leggono l'header della Home (TASK-007) e il footer (TASK-008).
// Per aggiungere o spostare una pagina nei menu si cambia solo questo file.
//
// Regola (ADR-002): l'header completo c'è solo in Home; nelle altre pagine si naviga dal footer.
// Una pagina che manca qui non si raggiunge dalle altre pagine.

/** Una voce dei menu: il testo che si legge e l'indirizzo della pagina */
export interface NavLink {
    label: string;
    path: string;
}

export const navLinks: readonly NavLink[] = [
    { label: 'Home', path: '/' },
    { label: 'Portfolio', path: '/progetti' },
    { label: 'Lo Studio', path: '/studio' },
    { label: 'Chi Sono', path: '/about' },
    // La pagina /faq arriva con TASK-020: fino ad allora il link porta a una pagina vuota (404 con TASK-011)
    { label: 'FAQ', path: '/faq' },
    { label: 'Party Corner', path: '/party' },
    { label: 'Contatti', path: '/contatti' },
];

/** L'indirizzo della pagina Contatti: l'header ne fa un pulsante a contorno invece di un link di testo */
export const CONTACT_PATH = '/contatti';
