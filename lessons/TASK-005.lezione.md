# Lezione — Una sola fonte per i dati del sito, senza dati inventati

## In parole semplici

Prima telefono, email, servizi e categorie erano scritti a mano dentro le pagine, e alcuni erano finti
(«+39 333 123 4567», «Via Roma 12»). Adesso stanno in una cartella sola, `src/content/`, e le pagine li leggono da
lì. È come la rubrica dello studio appesa in bacheca: se cambia il numero lo correggi in un posto e lo vedono tutti;
e se un numero non lo sai ancora, lasci la riga vuota invece di scriverne uno a caso. Il sito fa lo stesso: un dato
che manca non si mostra. In più, su tua richiesta, la sezione Video & Drone non c'è più.

## Prova a prevedere

In `src/content/site.test.ts` c'è un test che legge **tutti** i file `.ts` e `.tsx` di `src` e cerca i dati di esempio,
per esempio `'333 123 4567'`. Il test esclude i file che finiscono in `.test.ts` o `.test.tsx`.
Che cosa succederebbe se non li escludesse?

1. Niente: il test passerebbe lo stesso.
2. Il test sarebbe sempre rosso, anche con il sito pulito.
3. Il test diventerebbe più lento ma darebbe lo stesso risultato.

**Risposta**: la 2. La lista dei segnaposto da cercare sta proprio dentro `site.test.ts`: il test, leggendo sé stesso,
troverebbe `'333 123 4567'` e direbbe «c'è un dato di esempio nel codice». Un controllo che si accusa da solo non serve
a niente: per questo i file di test sono esclusi con `'!/src/**/*.test.{ts,tsx}'`.

## Passo 1 — Il «profilo» dello studio, con i buchi in vista

**File**: `src/content/site.ts` (già scritto)

```ts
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
```

**Riga per riga**

- `export interface SiteConfig {` — descrive la *forma* dei dati dello studio: quali campi esistono e di che tipo sono.
  Non contiene dati, è lo stampo. `export` la rende usabile dagli altri file.
- `name: string;` — campo **obbligatorio**: TypeScript non compila se manca. Nome, claim e area ci sono sempre.
- `email?: string;` — il **punto di domanda** dice «facoltativo»: il campo può esserci oppure valere `undefined`.
  Così diciamo in codice che email, telefono e social *possono mancare*, e chi li usa è obbligato a controllarlo.
- `hours?: string[];` — gli orari sono una lista di righe (`['Lun – Ven: …', 'Sab: …']`), non un testo unico: così la
  pagina li va a capo da sola.
- `/** ... */` — commenti speciali: l'editor li mostra quando passi il mouse sul campo.
- `export const siteConfig: SiteConfig = {` — i dati veri. `: SiteConfig` chiede a TypeScript di controllare che
  rispettino lo stampo: un errore di battitura (`emial`) diventa un errore rosso.
- `email: undefined,` — potevamo non scrivere proprio la riga, ma così si **vede** che cosa manca: chi apre il file
  trova l'elenco delle domande da fare a Michele.

**Perché**: un campo facoltativo vuoto è onesto; un numero di esempio sembra vero, e un cliente potrebbe chiamarlo.

## Passo 2 — Gli aiutanti che scartano i campi vuoti

**File**: `src/content/site.ts` (già scritto, la seconda metà)

```ts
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
```

**Riga per riga**

- `function isFilled(value: string | undefined): value is string {` — riceve un testo che potrebbe mancare. Il tipo di
  ritorno `value is string` è una promessa a TypeScript: «se rispondo `true`, da qui in poi `value` è sicuramente una
  stringa». Per questo dopo l'`if` possiamo usare `config.phone.replace(...)` senza errori.
- `value !== undefined && value.trim() !== ''` — vero solo se il campo c'è **e** non è vuoto. `trim()` toglie gli spazi
  ai lati: anche `'   '` conta come vuoto.
- `const channels: ContactChannel[] = [];` — una lista vuota che riempiamo solo con ciò che esiste.
- `if (isFilled(config.phone)) {` — se il telefono manca, non si aggiunge niente: la pagina non avrà la riga «Telefono».
- `` `tel:${config.phone.replace(/[^\d+]/g, '')}` `` — costruisce il link che fa partire la chiamata dal telefono.
  `/[^\d+]/g` vuol dire «ogni carattere che non è una cifra né un +»: gli spazi spariscono (`tel:+39…`), il testo a
  schermo resta con gli spazi.
- `` `mailto:${config.email}` `` — il link che apre la posta.
- `channels.push({ id: 'address', ... })` — l'indirizzo non ha `href`: non c'è un link standard da aprire.
- `return channels;` — con `siteConfig` di oggi la lista è vuota.

**Perché**: la regola «se manca non si mostra» sta in un posto solo. Contatti la usa oggi, navbar e footer la useranno
(TASK-007, TASK-008) senza riscrivere gli stessi `if`. E la funzione riceve il config come argomento: un test può
passarne uno finto (lo vedi nel passo 6).

## Passo 3 — Le categorie in un posto solo

**File**: `src/content/categories.ts` (già scritto)

```ts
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
    { slug: 'feste-ed-eventi', name: 'Feste ed Eventi' },
];

/** La categoria con questo slug, oppure undefined se non esiste */
export function categoryBySlug(slug: string | undefined): Category | undefined {
    return categories.find(category => category.slug === slug);
}
```

**Riga per riga**

- `import coverMatrimoni from '../assets/web/...jpg';` — Vite trasforma l'import di un'immagine nel suo indirizzo
  finale (con un codice nel nome per la cache). È una copia web leggera (129 kB), non un originale.
- `export type CategorySlug = 'matrimoni' | 'feste-ed-eventi';` — un **tipo unione**: lo slug può essere solo una di
  queste due parole. `'video-drone'` non c'è più: se qualcuno lo scrivesse in `categories`, TypeScript darebbe errore.
- `name: string;` — deve essere **identico** a quello salvato su Supabase, perché CategoryView cerca i progetti con
  `.eq('category', name)`. «Feste ed eventi» con la e minuscola non troverebbe niente.
- `cover?: string;` — facoltativa: per Feste ed Eventi non c'è ancora una foto giusta, e lasciarla vuota è meglio che
  metterne una sbagliata.
- `categories.find(category => category.slug === slug)` — `find` scorre la lista e restituisce il primo elemento per
  cui la condizione è vera; se nessuno va bene restituisce `undefined`.
- `slug: string | undefined` — accetta anche `undefined`, perché `useParams()` di React Router può darlo.

**Perché**: prima il Portfolio aveva la sua lista e CategoryView un'altra (`slugToCategory`). Se ne cambiavi una sola,
il link «Vai a» portava a una pagina sbagliata. Ora c'è una lista sola, e togliere Video & Drone è stato togliere una
riga.

## Passo 4 — Le testimonianze: vuote, e il consenso è obbligatorio

**File**: `src/content/testimonials.ts` (già scritto)

```ts
export interface Testimonial {
    quote: string;
    author: string;
    projectId?: string;
    /** Può valere solo true: una testimonianza senza consenso non entra nemmeno nel file */
    consent: true;
}

export const testimonials: Testimonial[] = [];

/** Vero se c'è almeno una testimonianza da mostrare */
export function hasTestimonials(list: readonly Testimonial[] = testimonials): boolean {
    return list.length > 0;
}
```

**Riga per riga**

- `consent: true;` — il tipo non è `boolean` ma il valore **`true`** e basta. Scrivere `consent: false` è un errore di
  compilazione: TypeScript ci aiuta a non pubblicare parole di un cliente senza il suo permesso.
- `export const testimonials: Testimonial[] = [];` — vuota apposta, finché Michele non porta testimonianze vere.
- `list: readonly Testimonial[] = testimonials` — **parametro con valore predefinito**: se chiami `hasTestimonials()`
  senza niente usa la lista vera; un test può passargli `[]` o una lista di prova. `readonly` promette che la funzione
  non modifica la lista.
- `return list.length > 0;` — vero se c'è almeno un elemento. La Home (TASK-014) mostrerà la sezione solo se è vero.

`press.ts` (riviste) e `faq.ts` (domande) seguono la stessa idea: liste tipizzate, vuote o `provisional`, e mai
inventate.

## Passo 5 — Contatti mostra solo ciò che esiste

**File**: `src/pages/Contact.tsx` (modifica)

```tsx
import { contactChannels, siteConfig, socialLinks } from '../content/site';
import { services } from '../content/services';

    // Solo i dati presenti in src/content/site.ts: un dato vuoto non si mostra.
    // Se non c'è nessun dato, sparisce tutta la colonna «Informazioni» e resta il modulo.
    const channels = contactChannels(siteConfig);
    const hours = siteConfig.hours ?? [];
    const socials = socialLinks(siteConfig);
    const hasInfo = channels.length > 0 || hours.length > 0 || socials.length > 0;

    // ...

                <div style={{ maxWidth: hasInfo ? '1100px' : '640px', margin: '0 auto', display: 'grid', gridTemplateColumns: hasInfo ? '1fr 1.5fr' : '1fr', gap: '6rem', alignItems: 'start' }}>

                    {hasInfo && (
                    <div>
                        {/* ... titolo «Informazioni» ... */}
                        {channels.map(item => (
                            <div key={item.id}>
                                <p>{item.label}</p>
                                <p>{item.href ? <a href={item.href} style={{ color: 'inherit' }}>{item.value}</a> : item.value}</p>
                            </div>
                        ))}
                        {hours.length > 0 && ( /* ... blocco «Orari» ... */ )}
                        {socials.length > 0 && ( /* ... blocco «Social» ... */ )}
                    </div>
                    )}

    // ...

                                        <option value="">Seleziona un servizio</option>
                                        {services.map(service => (
                                            <option key={service.id} value={service.id}>{service.title}</option>
                                        ))}
```

(Gli stili in linea dei blocchi sono rimasti com'erano; qui sopra sono accorciati.)

**Riga per riga**

- `const hours = siteConfig.hours ?? [];` — `??` vuol dire «se a sinistra c'è `undefined` (o `null`), usa quello a
  destra». Così `hours` è sempre una lista, magari vuota, e possiamo chiedere `hours.length` senza errori.
- `const hasInfo = ... || ... || ...;` — vero se c'è *almeno un* dato da mostrare.
- `gridTemplateColumns: hasInfo ? '1fr 1.5fr' : '1fr'` — l'operatore ternario `condizione ? se vero : se falso`: con i
  dati due colonne come prima, senza dati una sola, così il modulo non resta schiacciato a sinistra.
- `{hasInfo && ( ... )}` — in JSX, `condizione && elemento` disegna l'elemento solo se la condizione è vera. Con
  `siteConfig` di oggi la colonna non c'è proprio (non è nascosta: non esiste nella pagina).
- `{channels.map(item => ...)}` — una riga per ogni canale presente. `key={item.id}` serve a React per riconoscere
  le righe fra un disegno e l'altro.
- `item.href ? <a ...> : item.value` — telefono ed email diventano link cliccabili; l'indirizzo resta testo.
- `<option key={service.id} value={service.id}>` — il valore inviato è l'**id stabile** (`'video'`), non il titolo:
  se domani «Videomaking» cambia nome, le richieste già arrivate restano leggibili.

## Passo 6 — Il test che non si fida della memoria

**File**: `src/content/site.test.ts` (già scritto, la parte che scansiona il codice)

```ts
const knownPlaceholders = [
    '333 123 4567',
    '3331234567',
    'info@micheledemarco.it',
    'Via Roma 12',
    'Lun – Ven: 9:00 – 18:00',
    'Sab: 10:00 – 14:00',
];

describe('nessun dato di esempio nel codice', () => {
    const sources = import.meta.glob<string>(['/src/**/*.{ts,tsx}', '!/src/**/*.test.{ts,tsx}'], {
        query: '?raw',
        import: 'default',
        eager: true,
    });

    it('legge davvero i file di src', () => {
        expect(Object.keys(sources)).toContain('/src/pages/Contact.tsx');
    });

    it.each(knownPlaceholders)('«%s» non compare in nessun file', placeholder => {
        const filesWithPlaceholder = Object.entries(sources)
            .filter(([, text]) => text.includes(placeholder))
            .map(([path]) => path);
        expect(filesWithPlaceholder).toEqual([]);
    });
});
```

**Riga per riga**

- `const knownPlaceholders = [...]` — i dati finti che il sito mostrava. Se Michele dicesse che uno è vero, lo si
  toglie da qui.
- `import.meta.glob<string>([...], {...})` — una funzione di Vite: trova tutti i file che corrispondono ai modelli.
  `'/src/**/*.{ts,tsx}'` vuol dire «ogni .ts e .tsx in src, a qualsiasi profondità»; il `!` davanti al secondo modello
  vuol dire «tranne questi» (i test).
- `query: '?raw'` — legge i file **come testo**, invece di eseguirli.
- `import: 'default', eager: true` — dammi subito il testo (non una promessa da aspettare).
- `it('legge davvero i file di src', ...)` — un controllo del controllo: se il modello fosse sbagliato e non trovasse
  niente, i test qui sotto passerebbero senza aver guardato nulla. Questo li tiene onesti.
- `it.each(knownPlaceholders)(...)` — un test per ogni segnaposto; `%s` nel titolo diventa il segnaposto, così nel
  risultato leggi esattamente quale è tornato.
- `.filter(([, text]) => text.includes(placeholder))` — tiene solo i file il cui testo contiene il segnaposto.
  `[, text]` prende il secondo elemento di ogni coppia `[percorso, testo]`.
- `expect(filesWithPlaceholder).toEqual([])` — ci aspettiamo nessun file. Se fallisce, Vitest stampa **quali** file:
  sai subito dove andare.

**Perché**: il test sulla sola `siteConfig` controlla i dati; questo controlla anche le pagine. Sul `Contact.tsx` di
prima avrebbe trovato 6 righe: era rosso per la ragione giusta.

## Passo 7 — Un siteConfig finto solo per il test

**File**: `src/pages/Contact.test.tsx` (già scritto)

```tsx
vi.mock('../content/site', async importOriginal => ({
    ...(await importOriginal<typeof import('../content/site')>()),
    siteConfig: { name: 'Studio di prova', claim: 'Frase di prova', area: 'Zona di prova' },
}));

describe('Contatti senza dati di contatto', () => {
    it('non mostra la colonna Informazioni, gli orari né i social', () => {
        renderWithRouter(<Contact />);

        expect(screen.queryByText('Informazioni')).not.toBeInTheDocument();
        expect(screen.queryByText('Orari')).not.toBeInTheDocument();
        expect(screen.queryByRole('link', { name: /instagram|facebook/i })).not.toBeInTheDocument();
    });
});
```

**Riga per riga**

- `vi.mock('../content/site', ...)` — dice a Vitest: in questo file, chi importa `site.ts` riceve la versione qui sotto.
- `...(await importOriginal<...>())` — prende tutto il file vero (`contactChannels`, `socialLinks`…) e lo ricopia…
- `siteConfig: { name: ..., claim: ..., area: ... }` — …tranne `siteConfig`, sostituito da uno senza contatti.
  Così il test resta valido anche il giorno in cui Michele darà telefono ed email.
- `queryByText(...)` — a differenza di `getByText`, se non trova niente restituisce `null` invece di dare errore:
  è quello che serve per dire «questa cosa **non** c'è».

## Mettiti alla prova

### Quiz — Perché in `Testimonial` abbiamo scritto `consent: true` e non `consent: boolean`?

- [ ] Perché `true` occupa meno memoria di `boolean`.
- [x] Perché così TypeScript rifiuta una testimonianza con `consent: false`: senza consenso non entra nel file.
- [ ] Perché `boolean` non esiste in TypeScript.

**Spiegazione**: `true` qui è un *tipo* che ammette un solo valore. Il controllo avviene mentre scrivi il codice, non
quando il sito è già online: l'errore si vede prima che un cliente legga parole che non voleva pubblicare.

### Completa — trova una categoria dal suo slug

```ts
export function categoryBySlug(slug: string | undefined): Category | undefined {
    return categories.___(category => category.slug === slug);
}
```

**Soluzione**: `find`

**Spiegazione**: `find` restituisce il primo elemento che soddisfa la condizione, oppure `undefined` se nessuno la
soddisfa: proprio il tipo di ritorno `Category | undefined`. `filter` restituirebbe una lista, `map` trasformerebbe
tutti gli elementi.

### Trova l'errore — Instagram compare anche quando il campo è vuoto

```ts
export function socialLinks(config: SiteConfig): SocialLink[] {
    const links: SocialLink[] = [];
    if (config.instagramUrl !== undefined) {
        links.push({ id: 'instagram', label: 'Instagram', href: config.instagramUrl });
    }
    return links;
}
```

**Soluzione**: riga 3

**Spiegazione**: `!== undefined` lascia passare la stringa vuota `''`. Se qualcuno scrivesse `instagramUrl: ''`, la
pagina mostrerebbe un link «Instagram» che non porta da nessuna parte. La correzione è usare `isFilled(config.instagramUrl)`,
che scarta `undefined`, `''` e i soli spazi.

### Spiega a parole tue — Perché lasciare un campo vuoto è meglio che scrivere un dato di esempio «da cambiare dopo»?

**Punti chiave**:

- un dato di esempio sembra vero: un cliente può chiamare un numero sbagliato o andare a un indirizzo che non esiste;
- «da cambiare dopo» si dimentica, un campo vuoto invece si vede (nel file e nella tabella di `PAGES_AUDIT.md`);
- con il campo vuoto la pagina semplicemente non mostra quella parte: il sito resta corretto anche incompleto;
- il test sui segnaposto impedisce che i dati finti tornino per sbaglio.

## Cosa hai imparato

- **Fonte unica**: un dato sta in un file solo e le pagine lo leggono da lì; cambiarlo o toglierlo (come Video & Drone) è
  cambiare una riga.
- **Campo facoltativo (`?`)**: dice in codice che un dato può mancare e obbliga chi lo usa a controllarlo.
- **Tipo unione e tipo letterale**: `'matrimoni' | 'feste-ed-eventi'` e `consent: true` fanno controllare a TypeScript
  regole del progetto, non solo la sintassi.
- **Rendering condizionale**: `condizione && <elemento>` in JSX disegna una parte solo se serve.
- **Test che scansiona il codice**: `import.meta.glob` con `?raw` legge i file come testo; un test di controllo verifica
  che la ricerca non sia vuota.
- **`vi.mock` con `importOriginal`**: sostituisce un solo pezzo di un modulo nel test, tenendo vero tutto il resto.
