// Le testimonianze dei clienti. Vuoto apposta: entrano solo parole vere di clienti veri,
// con il loro consenso scritto a pubblicarle. Finché l'elenco è vuoto, le sezioni che
// mostrano testimonianze non compaiono (si chiede a hasTestimonials).

export interface Testimonial {
    /** Le parole del cliente, così come le ha scritte */
    quote: string;
    /** Il nome come il cliente ha accettato di mostrarlo, per esempio «Anna e Marco» */
    author: string;
    /** L'id del progetto su Supabase, se la testimonianza riguarda una storia del Portfolio */
    projectId?: string;
    /** Può valere solo true: una testimonianza senza consenso non entra nemmeno nel file */
    consent: true;
}

export const testimonials: Testimonial[] = [];

/** Vero se c'è almeno una testimonianza da mostrare */
export function hasTestimonials(list: readonly Testimonial[] = testimonials): boolean {
    return list.length > 0;
}
