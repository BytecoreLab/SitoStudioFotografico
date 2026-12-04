// I servizi dello studio: la griglia di /studio e il menu «Servizio di interesse» di /contatti
// leggono da qui. I testi vengono dalla pagina Lo Studio di prima; quelli che il sito non ha mai
// fatto confermare a Michele sono segnati provisional (vedi docs/PAGES_AUDIT.md).

/**
 * L'id non cambia mai, anche se cambia il titolo: è il valore che il modulo Contatti invia
 * e che potrà comparire negli indirizzi (per esempio /contatti?servizio=video).
 * 'party' è previsto per il Party Corner: si aggiunge all'elenco quando c'è il brief (TASK-021).
 */
export type ServiceId = 'matrimonio' | 'eventi' | 'video' | 'corporate' | 'party';

export interface Service {
    id: ServiceId;
    title: string;
    text: string;
    /** La copia web di una foto del servizio, quando c'è */
    image?: string;
    /** true se il testo non è ancora stato confermato da Michele */
    provisional?: boolean;
}

export const services: Service[] = [
    {
        id: 'matrimonio',
        title: 'Fotografia Matrimoniale',
        text: 'Raccontiamo il tuo giorno speciale con uno stile naturale e senza tempo. Ogni scatto cattura l\'emozione autentica del momento.',
    },
    {
        // Prima era «Videomaking & Drone»: il drone è stato tolto su richiesta dell'operatore (29 novembre 2026)
        id: 'video',
        title: 'Videomaking',
        text: 'Realizziamo film emozionali del tuo matrimonio.',
        provisional: true,
    },
    {
        // Da confermare: comunioni, battesimi ed eventi aziendali si fanno davvero?
        id: 'eventi',
        title: 'Feste ed Eventi',
        text: 'Compleanni, battesimi, comunioni e eventi aziendali. Ogni occasione merita di essere immortalata con cura e professionalità.',
        provisional: true,
    },
    {
        // Da confermare: lo studio fa servizi per le aziende?
        id: 'corporate',
        title: 'Servizi Corporate',
        text: 'Shooting professionali per aziende, personal branding, eventi aziendali e comunicazione visiva d\'impresa.',
        provisional: true,
    },
];
