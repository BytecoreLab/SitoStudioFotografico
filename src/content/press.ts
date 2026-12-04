// Riviste, blog e siti che hanno pubblicato un lavoro dello studio. Vuoto apposta: entra
// solo una pubblicazione reale, che Michele può mostrare. Finché l'elenco è vuoto, la fascia
// delle riviste non compare (si chiede a hasPressMentions).

export interface PressMention {
    /** Il nome della rivista o del sito */
    outlet: string;
    /** Il titolo dell'articolo, se c'è */
    title?: string;
    /** Il link all'articolo, se è online */
    url?: string;
    year?: number;
}

export const pressMentions: PressMention[] = [];

/** Vero se c'è almeno una pubblicazione da mostrare */
export function hasPressMentions(list: readonly PressMention[] = pressMentions): boolean {
    return list.length > 0;
}
