// Il «ponte» fra i campi del modulo admin e un Project (TASK-010).
// Nel modulo tutto è testo (un <input> restituisce sempre stringhe); nel database no:
// la data è una data, l'ordine è un numero, i crediti sono un array. Qui si passa da un mondo all'altro.
import type { Credit, Project } from '../../services/projects';

/** Una riga dell'editor dei crediti. `key` serve solo a React per riconoscere la riga: non si salva. */
export interface CreditRow {
    key: string;
    role: string;
    name: string;
}

/** I campi nuovi di un progetto così come stanno nel modulo: testo, tranne l'interruttore. */
export interface ProjectDetailsForm {
    location: string;
    event_date: string;
    intro: string;
    credits: CreditRow[];
    featured: boolean;
    sort_order: string;
}

/** Gli stessi campi pronti per projects.ts. I campi di testo vuoti valgono undefined: si salvano come NULL. */
export type ProjectDetails = Pick<Project, 'location' | 'event_date' | 'intro' | 'credits' | 'featured' | 'sort_order'>;

/** O i dati pronti, o il messaggio da mostrare all'admin. */
export type DetailsResult =
    | { ok: true; details: ProjectDetails }
    | { ok: false; error: string };

let lastKey = 0;

/** Una riga di credito nuova, con una chiave mai usata prima. */
export function newCreditRow(role = '', name = ''): CreditRow {
    lastKey += 1;
    return { key: `credito-${lastKey}`, role, name };
}

/** Il modulo vuoto del caricamento: gli stessi valori predefiniti del database (non in evidenza, ordine 0). */
export function emptyDetailsForm(): ProjectDetailsForm {
    return { location: '', event_date: '', intro: '', credits: [], featured: false, sort_order: '0' };
}

/** Il modulo di modifica riempito con i dati che il progetto ha già: niente va perso aprendo e salvando. */
export function detailsFormFrom(project: Project): ProjectDetailsForm {
    return {
        location: project.location ?? '',
        event_date: project.event_date ?? '',
        intro: project.intro ?? '',
        credits: project.credits.map((credit: Credit) => newCreditRow(credit.role, credit.name)),
        featured: project.featured,
        sort_order: String(project.sort_order),
    };
}

/** Testo ripulito dagli spazi ai lati; undefined se non resta niente. */
function optionalText(value: string): string | undefined {
    const trimmed = value.trim();
    return trimmed === '' ? undefined : trimmed;
}

/**
 * Legge il modulo e restituisce i dati da salvare, oppure l'errore da mostrare.
 * - Le righe dei crediti del tutto vuote si ignorano; una riga con solo ruolo o solo nome è un errore.
 * - L'ordine vuoto vale 0; deve essere un numero intero.
 */
export function readDetailsForm(form: ProjectDetailsForm): DetailsResult {
    const credits: Credit[] = [];
    for (const [index, row] of form.credits.entries()) {
        const role = row.role.trim();
        const name = row.name.trim();
        if (role === '' && name === '') continue;
        if (role === '' || name === '') {
            return { ok: false, error: `Errore: al credito ${index + 1} manca ${role === '' ? 'il ruolo' : 'il nome'}.` };
        }
        credits.push({ role, name });
    }

    const orderText = form.sort_order.trim();
    const sortOrder = orderText === '' ? 0 : Number(orderText);
    if (!Number.isInteger(sortOrder)) {
        return { ok: false, error: "Errore: l'ordine deve essere un numero intero (0, 1, 2…)." };
    }

    return {
        ok: true,
        details: {
            location: optionalText(form.location),
            event_date: optionalText(form.event_date),
            intro: optionalText(form.intro),
            credits,
            featured: form.featured,
            sort_order: sortOrder,
        },
    };
}
