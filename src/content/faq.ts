// Le domande frequenti per la pagina /faq (TASK-020).
//
// Sono domande PROPOSTE, scritte per lo studio: tutte provisional e senza risposta.
// Michele sceglie quali tenere, ne aggiunge altre e scrive le risposte; una risposta non si
// inventa mai (tempi, prezzi, acconti e trasferte dipendono solo da lui).

export interface FaqItem {
    /** Non cambia mai: servirà per i link diretti a una domanda (/faq#tempi-di-consegna) */
    id: string;
    question: string;
    /** Vuota finché Michele non la scrive */
    answer?: string;
    /** true finché Michele non ha approvato domanda e risposta */
    provisional?: boolean;
}

export const faqItems: FaqItem[] = [
    { id: 'disponibilita', question: 'Come scopro se la data del nostro matrimonio è ancora libera?', provisional: true },
    { id: 'prenotazione', question: 'Come si prenota il servizio? Serve un acconto?', provisional: true },
    { id: 'tempi-di-consegna', question: 'Dopo quanto tempo riceviamo le foto e il video?', provisional: true },
    { id: 'numero-di-foto', question: 'Quante foto riceviamo e in quale formato?', provisional: true },
    { id: 'trasferte', question: 'Lavori anche fuori dalla Campania?', provisional: true },
    { id: 'video', question: 'Il video si può avere insieme al servizio fotografico?', provisional: true },
    { id: 'incontro', question: 'Possiamo incontrarci prima del matrimonio?', provisional: true },
    { id: 'album', question: 'Realizzi anche album stampati?', provisional: true },
    { id: 'feste-ed-eventi', question: 'Fotografi anche feste ed eventi, oltre ai matrimoni?', provisional: true },
];
