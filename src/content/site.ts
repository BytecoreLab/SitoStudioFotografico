// I dati dello studio: una sola fonte per pagine, navbar e footer.
//
// Regola: qui entra solo ciò che è verificato. Un campo che Michele non ha ancora confermato
// resta undefined, e la parte di pagina che lo mostrerebbe non compare.
// Che cosa manca e a chi chiederlo: docs/PAGES_AUDIT.md, sezione «Campi vuoti in src/content».

export interface SiteConfig {
    /** Il nome dello studio, come nel logo e nel copyright */
    name: string;
    /** La frase che riassume lo studio */
    claim: string;
    /** Dove lavora lo studio */
    area: string;
    email?: string;
    /** Il telefono come va scritto a schermo, con gli spazi */
    phone?: string;
    address?: string;
    /** Una riga per ogni fascia di orario */
    hours?: string[];
    /** Partita IVA, per il footer */
    vatNumber?: string;
    /** L'indirizzo completo del profilo, non solo https://instagram.com */
    instagramUrl?: string;
    facebookUrl?: string;
}

export const siteConfig: SiteConfig = {
    name: 'Michele De Marco',
    // Il titolo della hero della Home di oggi
    claim: 'Emozioni da rivivere per sempre.',
    // Dal MASTER_PROMPT. «Su tutto il territorio nazionale» non c'è: va confermato da Michele.
    area: 'Campania',

    // Da chiedere a Michele: finché non arrivano restano vuoti.
    email: undefined,
    phone: undefined,
    address: undefined,
    hours: undefined,
    vatNumber: undefined,
    instagramUrl: undefined,
    facebookUrl: undefined,
};

/** Un modo per contattare lo studio, pronto da mostrare in una pagina */
export interface ContactChannel {
    id: 'phone' | 'email' | 'address';
    label: string;
    value: string;
    /** Il link che apre il telefono o la posta; l'indirizzo non ne ha */
    href?: string;
}

/** Un profilo social dello studio */
export interface SocialLink {
    id: 'instagram' | 'facebook';
    label: string;
    href: string;
}

/** Vero se il campo ha un testo: undefined, '' e '   ' contano come vuoti */
function isFilled(value: string | undefined): value is string {
    return value !== undefined && value.trim() !== '';
}

/** Telefono, email e indirizzo, solo quelli presenti, nell'ordine in cui si mostrano */
export function contactChannels(config: SiteConfig): ContactChannel[] {
    const channels: ContactChannel[] = [];
    if (isFilled(config.phone)) {
        // Nel link tel: restano solo le cifre e il +
        channels.push({ id: 'phone', label: 'Telefono', value: config.phone, href: `tel:${config.phone.replace(/[^\d+]/g, '')}` });
    }
    if (isFilled(config.email)) {
        channels.push({ id: 'email', label: 'Email', value: config.email, href: `mailto:${config.email}` });
    }
    if (isFilled(config.address)) {
        channels.push({ id: 'address', label: 'Indirizzo', value: config.address });
    }
    return channels;
}

/** Instagram e Facebook, solo quelli presenti */
export function socialLinks(config: SiteConfig): SocialLink[] {
    const links: SocialLink[] = [];
    if (isFilled(config.instagramUrl)) {
        links.push({ id: 'instagram', label: 'Instagram', href: config.instagramUrl });
    }
    if (isFilled(config.facebookUrl)) {
        links.push({ id: 'facebook', label: 'Facebook', href: config.facebookUrl });
    }
    return links;
}
