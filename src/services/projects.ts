// L'unico posto del sito pubblico che legge i progetti da Supabase (ADR-003).
// Le pagine chiamano queste funzioni e ricevono Project già pronti: tipi certi, campi vuoti già sistemati.
// Ogni funzione lancia un Error se Supabase risponde con un errore: decide la pagina che cosa mostrare.
import { supabase } from './supabaseClient';

/** Una voce dei crediti: chi ha fatto che cosa (es. { role: 'Location', name: 'Tenuta Pegaso' }). */
export interface Credit {
    role: string;
    name: string;
}

/** Un progetto come lo usano le pagine. I campi facoltativi mancano (undefined) quando nel database sono vuoti. */
export interface Project {
    id: string;
    title: string;
    category: string;
    cover_url: string;
    description: string | null;
    gallery_urls: string[];
    created_at: string;
    location?: string;
    /** Giorno dell'evento, 'AAAA-MM-GG' */
    event_date?: string;
    intro?: string;
    credits: Credit[];
    featured: boolean;
    sort_order: number;
}

const TABLE = 'projects';

// Una riga così come arriva da Supabase: prima della migrazione le colonne nuove non ci sono,
// e anche dopo possono essere null. Per questo qui tutto è «forse».
type ProjectRow = Partial<Record<keyof Project, unknown>>;

function text(value: unknown): string | undefined {
    return typeof value === 'string' && value.trim() !== '' ? value : undefined;
}

function toCredits(value: unknown): Credit[] {
    if (!Array.isArray(value)) return [];
    // Tiene solo le voci con ruolo e nome di testo: una voce rotta non deve rompere la pagina
    return value.filter((item): item is Credit =>
        typeof item === 'object' && item !== null
        && typeof (item as Credit).role === 'string'
        && typeof (item as Credit).name === 'string',
    );
}

/** Trasforma una riga del database in un Project con valori sicuri. Esportata per i test. */
export function toProject(row: ProjectRow): Project {
    return {
        id: String(row.id),
        title: String(row.title ?? ''),
        category: String(row.category ?? ''),
        cover_url: String(row.cover_url ?? ''),
        description: text(row.description) ?? null,
        gallery_urls: Array.isArray(row.gallery_urls) ? row.gallery_urls.filter(u => typeof u === 'string') : [],
        created_at: String(row.created_at ?? ''),
        location: text(row.location),
        event_date: text(row.event_date),
        intro: text(row.intro),
        credits: toCredits(row.credits),
        featured: row.featured === true,
        sort_order: typeof row.sort_order === 'number' ? row.sort_order : 0,
    };
}

function rowsToProjects(data: unknown, error: { message: string } | null, what: string): Project[] {
    if (error) throw new Error(`${what}: ${error.message}`);
    return Array.isArray(data) ? data.map(row => toProject(row as ProjectRow)) : [];
}

/** Tutti i progetti, nell'ordine del sito: sort_order crescente, poi il più recente. */
export async function getProjects(): Promise<Project[]> {
    const { data, error } = await supabase
        .from(TABLE)
        .select('*')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false });
    return rowsToProjects(data, error, 'Lettura dei progetti');
}

/** Un progetto per id; null se non esiste. */
export async function getProject(id: string): Promise<Project | null> {
    const { data, error } = await supabase
        .from(TABLE)
        .select('*')
        .eq('id', id)
        .maybeSingle();
    if (error) throw new Error(`Lettura del progetto ${id}: ${error.message}`);
    return data ? toProject(data as ProjectRow) : null;
}

/** I progetti in evidenza, per sort_order crescente. */
export async function getFeatured(): Promise<Project[]> {
    const { data, error } = await supabase
        .from(TABLE)
        .select('*')
        .eq('featured', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false });
    return rowsToProjects(data, error, 'Lettura dei progetti in evidenza');
}

/** Gli ultimi n progetti caricati. */
export async function getLatest(n: number): Promise<Project[]> {
    const { data, error } = await supabase
        .from(TABLE)
        .select('*')
        .order('created_at', { ascending: false })
        .limit(n);
    return rowsToProjects(data, error, 'Lettura degli ultimi progetti');
}

/** I progetti di una categoria (il nome, come in src/content/categories.ts), nell'ordine del sito. */
export async function getByCategory(category: string): Promise<Project[]> {
    const { data, error } = await supabase
        .from(TABLE)
        .select('*')
        .eq('category', category)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false });
    return rowsToProjects(data, error, `Lettura della categoria ${category}`);
}

/** Il progetto prima e quello dopo `id` nell'ordine di getProjects(), per «storia precedente / successiva». */
export async function getSiblings(id: string): Promise<{ prev?: Project; next?: Project }> {
    // I progetti sono poche decine: leggerli tutti è più semplice e sicuro di due query con i confronti
    const projects = await getProjects();
    const index = projects.findIndex(project => project.id === id);
    if (index === -1) return {};
    return { prev: projects[index - 1], next: projects[index + 1] };
}


// --- Scritture (TASK-010) ---
// Le usa solo la dashboard admin. Le policy RLS di Supabase decidono chi può scrivere:
// qui non si controlla il ruolo, si mostra l'errore che il server restituisce.

/** I campi che l'admin può scrivere: tutti tranne id e created_at, che decide il database. */
export type ProjectWrite = Omit<Project, 'id' | 'created_at'>;

/** Un progetto nuovo: titolo, categoria, copertina e galleria servono; il resto prende i valori predefiniti. */
export type NewProject = Pick<ProjectWrite, 'title' | 'category' | 'cover_url' | 'gallery_urls'> & Partial<ProjectWrite>;

// Colonne di testo che nel database possono essere NULL
const NULLABLE_TEXT: readonly string[] = ['description', 'location', 'event_date', 'intro'];

/**
 * Trasforma i campi di un Project nella riga da mandare a Supabase. Esportata per i test.
 * - Si scrivono solo le chiavi presenti: una chiave assente resta com'è nel database.
 * - Testo facoltativo vuoto o undefined → null (JSON.stringify scarterebbe undefined e il campo non si svuoterebbe).
 * - credits → array di { role, name } puliti: niente chiavi in più, niente spazi ai lati.
 */
export function toRow(fields: Partial<ProjectWrite>): Record<string, unknown> {
    const row: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(fields)) {
        if (NULLABLE_TEXT.includes(key)) {
            row[key] = typeof value === 'string' && value.trim() !== '' ? value.trim() : null;
        } else if (key === 'credits') {
            row.credits = ((value as Credit[] | undefined) ?? []).map(credit => ({ role: credit.role.trim(), name: credit.name.trim() }));
        } else if (value !== undefined) {
            row[key] = value;
        }
    }
    return row;
}

/** Salva un progetto nuovo. */
export async function createProject(project: NewProject): Promise<void> {
    const { error } = await supabase.from(TABLE).insert([toRow(project)]);
    if (error) throw new Error(`Salvataggio del progetto nuovo: ${error.message}`);
}

/**
 * Aggiorna solo i campi passati in `patch`; gli altri restano come sono.
 * Se nessuna riga cambia (id sbagliato, o le policy non lo permettono) lancia un Error:
 * Supabase in quel caso non segnala errori, restituisce solo zero righe.
 */
export async function updateProject(id: string, patch: Partial<ProjectWrite>): Promise<void> {
    const row = toRow(patch);
    if (Object.keys(row).length === 0) return;
    const { data, error } = await supabase.from(TABLE).update(row).eq('id', id).select('id');
    if (error) throw new Error(`Aggiornamento del progetto ${id}: ${error.message}`);
    if (!Array.isArray(data) || data.length === 0) {
        throw new Error(`Aggiornamento del progetto ${id}: nessuna riga modificata (progetto inesistente o permessi mancanti)`);
    }
}

/** Elimina un progetto. Le foto nello Storage restano: la dashboard non le cancellava neanche prima. */
export async function deleteProject(id: string): Promise<void> {
    const { data, error } = await supabase.from(TABLE).delete().eq('id', id).select('id');
    if (error) throw new Error(`Eliminazione del progetto ${id}: ${error.message}`);
    if (!Array.isArray(data) || data.length === 0) {
        throw new Error(`Eliminazione del progetto ${id}: nessuna riga eliminata (progetto inesistente o permessi mancanti)`);
    }
}
