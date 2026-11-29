# Lezione — I primi test del sito: ogni pagina pubblica si apre e mostra il suo titolo

## In parole semplici

Abbiamo insegnato al progetto a controllarsi da solo. Con `npm run test` un programma (Vitest) apre le pagine
del sito dentro un browser finto, senza schermo, e verifica che ognuna si apra e mostri il suo titolo.
È come il giro di controllo che si fa in uno studio prima di aprire al pubblico: le luci si accendono? Le porte
si aprono? Se domani cambiamo il codice e rompiamo una pagina per sbaglio, il controllo diventa rosso subito,
prima che se ne accorga un cliente. I dati di Supabase nei test sono finti: il database vero non viene mai toccato.

## Prova a prevedere

Il browser finto (jsdom) non disegna niente sullo schermo e non sa quando un elemento «entra» nella finestra.
Molte pagine usano `whileInView` di Framer Motion («anima quando entra nello schermo»), che per funzionare chiede
al browser un `IntersectionObserver`. Nel file di setup ne abbiamo messo uno finto. Se lo togliessimo,
che cosa succederebbe ai 6 test delle pagine?

1. Passerebbero tutti lo stesso: le animazioni non contano nei test.
2. Fallirebbero solo le pagine che usano `whileInView`.
3. Fallirebbero tutti e 6.

**Risposta**: la 2. L'abbiamo provato davvero: falliscono `/`, `/progetti`, `/studio` e `/about` con
`ReferenceError: IntersectionObserver is not defined`, mentre `/contatti` e `/party` passano, perché non usano
`whileInView`. Il motivo: quando un elemento con `whileInView` compare, Framer Motion esegue
`new IntersectionObserver(...)`. In jsdom quella parola non esiste, il codice si rompe e React smonta la pagina:
il titolo non c'è più e il test non lo trova.

## Passo 1 — Installare gli strumenti e aggiungere il comando

**File**: `package.json` (già scritto)

```json
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "devDependencies": {
    "@testing-library/dom": "^10.4.2",
    "@testing-library/jest-dom": "^8.0.0",
    "@testing-library/react": "^16.3.3",
    "@testing-library/user-event": "^14.6.13",
    "jsdom": "^31.0.1",
    "vitest": "^5.1.2"
  }
```

(Qui sopra ci sono solo le righe nuove delle `devDependencies`; le altre sono rimaste com'erano.)

**Riga per riga**

- `"test": "vitest run"` — `npm run test` lancia Vitest **una volta** e poi esce, dicendo verde o rosso. È quello che usa anche la CI su GitHub.
- `"test:watch": "vitest"` — `npm run test:watch` tiene Vitest acceso: a ogni salvataggio di un file rilancia i test. Comodo mentre si lavora.
- `vitest` — il programma che trova i file `*.test.tsx`, li esegue e scrive il risultato.
- `jsdom` — il browser finto: un `document`, una `window`, i tag HTML… tutto in memoria, senza schermo.
- `@testing-library/react` — disegna un componente React dentro jsdom (`render`) e lo cerca come farebbe una persona (`screen.getByRole(...)`).
- `@testing-library/dom` — la base su cui lavora la libreria qui sopra. La chiede lei stessa («peer dependency»): scriverla qui evita sorprese.
- `@testing-library/jest-dom` — aggiunge controlli leggibili come `toBeInTheDocument()` («è nella pagina?»).
- `@testing-library/user-event` — simula clic e digitazione di una persona. Oggi non lo usiamo: servirà nelle task con i moduli e i menu.

**Perché**: stanno in `devDependencies` perché servono a chi sviluppa, non al sito pubblicato. Quando si fa la
build per il pubblico, nessuno di questi pacchetti finisce nel sito.

## Passo 2 — Dire a Vitest come lavorare

**File**: `vite.config.ts` (già scritto)

```ts
/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Vitest (npm run test): stesso Vite del sito, ma dentro un browser finto (jsdom)
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    // Solo i test di Vitest dentro src: i test di Playwright (ultima fase) staranno altrove
    include: ['src/**/*.test.{ts,tsx}'],
    // Prima di ogni test azzera il conteggio delle chiamate dei mock (vi.fn)
    clearMocks: true,
  },
})
```

**Riga per riga**

- `/// <reference types="vitest/config" />` — dice a TypeScript che dentro la configurazione di Vite può esserci anche il blocco `test`. Senza, `npm run build` darebbe un errore di tipo su `test`.
- `test: {` — tutto quello che c'è qui dentro lo legge solo Vitest; la build del sito lo ignora.
- `environment: 'jsdom'` — esegui i test dentro il browser finto, perché i nostri componenti usano `document` e `window`.
- `setupFiles: ['./src/test/setup.ts']` — prima di ogni file di test esegui questo file di preparazione (Passo 4).
- `include: ['src/**/*.test.{ts,tsx}']` — i test sono i file che finiscono con `.test.ts` o `.test.tsx` dentro `src`. Così, quando arriverà Playwright con i suoi test in un'altra cartella, Vitest non proverà a eseguirli.
- `clearMocks: true` — prima di ogni test azzera i contatori delle funzioni finte (`vi.fn`): un test non eredita le chiamate del test prima.

**Perché**: mettere i test nella stessa configurazione di Vite significa che i test vedono il codice esattamente
come lo vede il sito: stessi import delle foto, stesso `import.meta.glob` della Home, stesso plugin React.

## Passo 3 — Un Supabase finto

**File**: `src/test/supabaseMock.ts` (già scritto)

```ts
// Il client Supabase FINTO che usano tutti i test.
// setup.ts dice a Vitest: «quando un file importa src/services/supabaseClient, dagli questo».
// È l'unico posto da cui i test leggono dati: nessuna chiamata arriva al vero Supabase.
import { vi } from 'vitest';

type Row = Record<string, unknown>;

// Dati finti, riconoscibili come tali: non sono lavori o persone reali.
export const fakeProjects = [
    {
        id: 'progetto-finto-1',
        title: 'Matrimonio di prova in villa',
        category: 'Matrimoni',
        cover_url: '/test/copertina-1.jpg',
        description: 'Descrizione finta usata solo nei test.',
        gallery_urls: ['/test/foto-1a.jpg', '/test/foto-1b.jpg'],
        created_at: '2026-05-10T10:00:00Z',
    },
    {
        id: 'progetto-finto-2',
        title: 'Festa di prova in giardino',
        category: 'Feste ed Eventi',
        cover_url: '/test/copertina-2.jpg',
        description: null,
        gallery_urls: [],
        created_at: '2026-04-02T18:30:00Z',
    },
];

export const fakeProfiles = [
    { id: 'utente-admin', role: 'admin', email: 'admin@example.test' },
    // Qualunque ruolo diverso da 'admin' vale come utente normale
    { id: 'utente-ospite', role: 'guest', email: 'ospite@example.test' },
];

const tables: Record<string, Row[]> = {
    projects: fakeProjects,
    profiles: fakeProfiles,
};

interface FakeResult {
    data: unknown;
    error: { message: string } | null;
}

// Imita una query di Supabase: from('projects').select('*').eq(...).order(...) e poi await.
// Ogni metodo restituisce la query stessa (così si possono mettere in fila);
// "then" fa funzionare await e restituisce { data, error } come Supabase.
class FakeQuery implements PromiseLike<FakeResult> {
    private rows: Row[];
    private onlyFirst = false;

    constructor(rows: Row[]) {
        this.rows = [...rows];
    }

    select() {
        return this;
    }

    eq(column: string, value: unknown) {
        this.rows = this.rows.filter(row => row[column] === value);
        return this;
    }

    order(column: string, { ascending = true }: { ascending?: boolean } = {}) {
        const direction = ascending ? 1 : -1;
        this.rows = [...this.rows].sort((a, b) => String(a[column]).localeCompare(String(b[column])) * direction);
        return this;
    }

    single() {
        this.onlyFirst = true;
        return this;
    }

    then<R1 = FakeResult, R2 = never>(
        onFulfilled?: ((value: FakeResult) => R1 | PromiseLike<R1>) | null,
        onRejected?: ((reason: unknown) => R2 | PromiseLike<R2>) | null,
    ): PromiseLike<R1 | R2> {
        return Promise.resolve(this.result()).then(onFulfilled, onRejected);
    }

    private result(): FakeResult {
        if (!this.onlyFirst) return { data: this.rows, error: null };
        const first = this.rows[0];
        return first
            ? { data: first, error: null }
            : { data: null, error: { message: 'Nessuna riga trovata (mock)' } };
    }
}

// Stesso nome dell'export vero di src/services/supabaseClient.ts.
// Le funzioni sono vi.fn: un test può chiedere «è stata chiamata?» o cambiarne la risposta.
export const supabase = {
    from: vi.fn((table: string) => {
        const rows = tables[table];
        if (!rows) {
            throw new Error(`Tabella "${table}" non prevista nel mock: aggiungila in src/test/supabaseMock.ts`);
        }
        return new FakeQuery(rows);
    }),
    auth: {
        // Di base nessuno ha fatto il login
        getSession: vi.fn(async () => ({ data: { session: null }, error: null })),
        onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: () => {} } } })),
        signOut: vi.fn(async () => ({ error: null })),
    },
};
```

**Riga per riga**

- `export const fakeProjects = [...]` — due «racconti» inventati con gli stessi campi della tabella vera (`id`, `title`, `category`, `cover_url`, …). I titoli dicono «di prova»: nessuno li scambierà per lavori veri.
- `cover_url: '/test/copertina-1.jpg'` — un indirizzo che non esiste. Va bene: jsdom non scarica le immagini, quindi non parte nessuna richiesta.
- `const tables = { projects: ..., profiles: ... }` — il «database» finto: il nome della tabella porta alle sue righe.
- `class FakeQuery` — imita la catena di Supabase. Nel codice vero si scrive `supabase.from('projects').select('*').order('created_at', ...)`: ogni pezzo restituisce la query stessa (`return this`), così il pezzo dopo si può attaccare.
- `this.rows = [...rows]` — copia le righe: filtrare o ordinare una query non rovina i dati per il test dopo.
- `eq(column, value)` — tiene solo le righe in cui la colonna ha quel valore, come `WHERE column = value`. Serve, per esempio, a `profiles.eq('id', ...)`.
- `order(column, { ascending = true })` — ordina per quella colonna; con `ascending: false` dal più recente al più vecchio, come chiede la pagina Projects.
- `single()` — «voglio una riga sola»: alla fine si restituisce la prima, o un errore se non ce n'è nessuna, proprio come Supabase.
- `then(onFulfilled, onRejected)` — è il trucco che fa funzionare `await`. JavaScript, davanti a `await qualcosa`, guarda se `qualcosa` ha un metodo `then`: se sì, lo chiama e aspetta il risultato. Qui il risultato è `{ data, error }`, la stessa forma che restituisce Supabase.
- `export const supabase = {` — si chiama come l'export del file vero. Le pagine scrivono `import { supabase } from '../services/supabaseClient'` e ricevono questo oggetto senza accorgersi di niente.
- `from: vi.fn((table) => ...)` — `vi.fn` crea una funzione «spia»: fa quello che c'è scritto dentro, ma si ricorda chi l'ha chiamata e con che cosa. Un test può chiedere `expect(supabase.from).toHaveBeenCalledWith('projects')`.
- `throw new Error('Tabella ... non prevista nel mock ...')` — se una pagina nuova chiede una tabella che il mock non conosce, l'errore dice subito dove aggiungerla.
- `getSession: vi.fn(async () => ({ data: { session: null } ... }))` — «nessuno ha fatto il login». La Navbar la chiama a ogni pagina.
- `onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: () => {} } } }))` — la Navbar si mette in ascolto dei login e, quando la pagina si chiude, chiama `unsubscribe`: qui è una funzione che non fa niente, ma deve esistere.

**Perché**: i test non devono dipendere da internet, dalla password in `.env.local` o da che cosa c'è oggi nel
database. Con dati finti e sempre uguali, il test dà lo stesso risultato oggi, domani e sul server della CI.
E il database vero, con i lavori veri di Michele, non si tocca mai.

## Passo 4 — La preparazione comune a tutti i test

**File**: `src/test/setup.ts` (già scritto)

```ts
// Preparazione comune: Vitest esegue questo file prima di ogni file di test
// (è in "setupFiles" dentro vite.config.ts).
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, expect, vi } from 'vitest';

// 1. SUPABASE FINTO
// Chi importa src/services/supabaseClient riceve src/test/supabaseMock.ts.
// Così il file vero (che crea il client e legge .env.local) nei test non parte mai.
vi.mock('../services/supabaseClient', () => import('./supabaseMock'));

// 2. RETE BLOCCATA
// Se qualcosa prova comunque a usare fetch, la chiamata fallisce e il test diventa rosso (vedi afterEach).
const blockedFetch = vi.fn((input: RequestInfo | URL) =>
    Promise.reject(new Error(`Chiamata di rete bloccata nei test: ${String(input)}`)),
);
vi.stubGlobal('fetch', blockedFetch);

// 3. CIÒ CHE AL BROWSER FINTO (jsdom) MANCA

// matchMedia: Framer Motion lo usa per «riduci animazioni», Navbar e Projects per altre domande.
// Qui risponde sempre «no» (matches: false), come uno schermo largo senza preferenze.
vi.stubGlobal('matchMedia', vi.fn((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
})));

// IntersectionObserver: Framer Motion lo usa per whileInView («anima quando entra nello schermo»).
// Quello finto non avvisa mai: le animazioni restano ferme, ma gli elementi sono comunque nella pagina.
class FakeIntersectionObserver {
    readonly root = null;
    readonly rootMargin = '0px';
    readonly thresholds = [0];
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
        return [];
    }
}
vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);

// scrollTo: jsdom non sa scorrere la pagina (scrive un errore in console). ScrollToTop e IntroSplash lo chiamano.
vi.stubGlobal('scrollTo', vi.fn());

// elementsFromPoint: la Navbar lo usa per capire se sotto c'è una zona chiara o scura.
// jsdom non disegna la pagina, quindi «sotto non c'è niente».
document.elementsFromPoint = () => [];

// 4. DOPO OGNI TEST
afterEach(() => {
    // Smonta ciò che il test ha disegnato, così il test dopo parte da una pagina vuota
    cleanup();
    expect(blockedFetch, 'Un test ha provato a usare la rete: i dati devono arrivare dal mock').not.toHaveBeenCalled();
});
```

**Riga per riga**

- `import '@testing-library/jest-dom/vitest'` — da qui in poi `expect(...)` conosce `toBeInTheDocument()` e gli altri controlli sul DOM, in tutti i file di test.
- `vi.mock('../services/supabaseClient', () => import('./supabaseMock'))` — la riga più importante. Dice: «ogni volta che qualcuno importa `src/services/supabaseClient`, dagli invece il contenuto di `supabaseMock.ts`». Il percorso parte dalla cartella di questo file (`src/test/`), per questo comincia con `../`. Vitest sposta questa riga in cima prima di eseguire il file, così vale già quando le pagine vengono importate.
- `const blockedFetch = vi.fn(... Promise.reject(...))` — un `fetch` che non va mai in rete: risponde sempre con un errore e si ricorda di essere stato chiamato. Supabase, per parlare con il server, usa proprio `fetch`.
- `vi.stubGlobal('fetch', blockedFetch)` — mette il `fetch` finto al posto di quello vero, per tutti.
- `vi.stubGlobal('matchMedia', ...)` — `window.matchMedia('(min-width: 981px)')` chiede al browser «lo schermo è largo?». jsdom non lo sa: il nostro risponde sempre «no» (`matches: false`) e offre i metodi per mettersi in ascolto, che non fanno niente.
- `class FakeIntersectionObserver` — ha gli stessi metodi di quello vero (`observe`, `unobserve`, `disconnect`), ma non avvisa mai. Gli elementi con `whileInView` restano nello stato iniziale (per esempio trasparenti) però sono nella pagina, e il test li trova.
- `vi.stubGlobal('scrollTo', vi.fn())` — `ScrollToTop` riporta la pagina in cima a ogni cambio di indirizzo. jsdom non sa scorrere e scriverebbe «Not implemented» in console; la spia invece accetta la chiamata in silenzio (e un test futuro potrà controllare che sia avvenuta).
- `document.elementsFromPoint = () => []` — la Navbar chiede «che cosa c'è sotto di me?» per scegliere logo chiaro o scuro. Questo mancava nella lista della task, ma senza cadono **tutte** le pagine: la Navbar è in ogni pagina e la funzione in jsdom non esiste.
- `afterEach(() => { cleanup(); ... })` — dopo ogni test: smonta la pagina disegnata e controlla che nessuno abbia usato la rete. Se qualcuno l'ha fatto, il test diventa rosso con un messaggio che spiega perché.
- `cleanup()` — di solito Testing Library pulisce da sola, ma solo se trova un `afterEach` «globale». Noi importiamo `afterEach` da `vitest` (senza l'opzione `globals`), quindi la pulizia la chiediamo noi.

**Perché**: jsdom è un browser «di carta»: ha i tag, ma non lo schermo, lo scorrimento o la misura di che cosa
è visibile. Ogni cosa che il nostro codice usa e jsdom non ha va simulata, una volta sola, qui. E il blocco della
rete trasforma la regola «nessun test chiama Supabase» in un controllo automatico: provato togliendo `vi.mock`,
il test di `/progetti` diventa rosso con «Un test ha provato a usare la rete».

## Passo 5 — Un aiuto per disegnare una pagina a un certo indirizzo

**File**: `src/test/render.tsx` (già scritto)

```tsx
import type { ReactElement, ReactNode } from 'react';
import { render, type RenderOptions, type RenderResult } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

interface RenderWithRouterOptions extends Omit<RenderOptions, 'wrapper'> {
    /** L'indirizzo da cui parte il router, per esempio '/progetti'. Se manca: '/' */
    route?: string;
}

/**
 * Disegna `ui` dentro un MemoryRouter: un router che tiene l'indirizzo in memoria,
 * senza la barra del browser. Restituisce il risultato di render di Testing Library.
 */
export function renderWithRouter(ui: ReactElement, { route = '/', ...options }: RenderWithRouterOptions = {}): RenderResult {
    const Wrapper = ({ children }: { children: ReactNode }) => (
        <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
    );
    return render(ui, { wrapper: Wrapper, ...options });
}
```

**Riga per riga**

- `interface RenderWithRouterOptions extends Omit<RenderOptions, 'wrapper'>` — le opzioni sono quelle normali di `render`, tranne `wrapper` (quello lo mettiamo noi), più `route`.
- `route?: string` — il punto di domanda vuol dire «facoltativo».
- `{ route = '/', ...options }` — se il test non dice niente, si parte dalla Home; tutte le altre opzioni passano così come sono a `render`.
- `<MemoryRouter initialEntries={[route]}>` — nel sito vero (`main.tsx`) c'è `BrowserRouter`, che legge l'indirizzo dalla barra del browser. Nei test non c'è una barra: `MemoryRouter` tiene l'indirizzo in memoria e parte da quello che gli diamo.
- `const Wrapper = ...` — un piccolo componente che avvolge la pagina con il router. Serve perché `Link`, `useLocation` e `Routes` funzionano solo dentro un router.
- `return render(ui, { wrapper: Wrapper, ...options })` — disegna e restituisce il risultato di Testing Library (con `unmount`, `rerender`, …), come chiede il contratto della task.

**Perché**: `App` non contiene il router (è in `main.tsx`). Senza questo aiuto ogni test dovrebbe ripetere
`<MemoryRouter initialEntries={...}>`; così basta `renderWithRouter(<App />, { route: '/studio' })`.

## Passo 6 — I test

**File**: `src/App.test.tsx` (già scritto)

```tsx
import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import App from './App';
import { supabase } from './services/supabaseClient';
import { fakeProjects, supabase as fakeSupabase } from './test/supabaseMock';
import { renderWithRouter } from './test/render';

// Ogni pagina pubblica, con il titolo (h1) che deve mostrare.
// Se un titolo cambia per scelta, si aggiorna qui; se cambia per sbaglio, il test lo dice.
const publicRoutes = [
    { route: '/', title: /emozioni da/i },
    { route: '/progetti', title: /racconti in evidenza/i },
    { route: '/studio', title: /i servizi/i },
    { route: '/about', title: /michele/i },
    { route: '/contatti', title: /contatti/i },
    { route: '/party', title: /party corner/i },
];

describe('test di fumo: le route pubbliche', () => {
    it.each(publicRoutes)('$route si monta e mostra il suo titolo', async ({ route, title }) => {
        renderWithRouter(<App />, { route });

        // Il titolo giusto, e uno solo: se la route mostrasse un'altra pagina, il nome non tornerebbe
        const heading = await screen.findByRole('heading', { level: 1, name: title });
        expect(heading).toBeInTheDocument();
        expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    });
});

describe('i dati arrivano solo dal mock di Supabase', () => {
    it('le pagine ricevono il client finto, non quello vero', () => {
        expect(supabase).toBe(fakeSupabase);
    });

    it('/progetti mostra i racconti finti del mock', async () => {
        renderWithRouter(<App />, { route: '/progetti' });

        for (const project of fakeProjects) {
            expect(await screen.findByRole('heading', { level: 2, name: project.title })).toBeInTheDocument();
        }
        expect(fakeSupabase.from).toHaveBeenCalledWith('projects');
    });
});
```

**Riga per riga**

- `const publicRoutes = [...]` — la lista delle pagine da controllare: l'indirizzo e il titolo atteso.
- `/emozioni da/i` — una «espressione regolare»: vuol dire «il titolo **contiene** "emozioni da"», con la `i` che ignora maiuscole e minuscole. Si usa un pezzo del titolo perché nella Home il titolo va a capo con `<br />` e il testo completo diventa «Emozioni darivivere…», poco comodo da scrivere per intero.
- `it.each(publicRoutes)(...)` — scrive un test per ogni elemento della lista: 6 test con una sola funzione. `$route` nel nome viene sostituito dall'indirizzo, così nel risultato si legge «/studio si monta e mostra il suo titolo».
- `renderWithRouter(<App />, { route })` — disegna **tutta** l'app (Navbar, pagina, Footer) partendo da quell'indirizzo, come farebbe un visitatore che scrive l'indirizzo nel browser.
- `await screen.findByRole('heading', { level: 1, name: title })` — cerca un titolo `<h1>` con quel testo, come lo cercherebbe un lettore di schermo. `findBy…` aspetta un po' (fino a 1 secondo) se il titolo non c'è ancora; se non arriva, il test fallisce.
- `expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)` — e di `<h1>` ce n'è uno solo: una pagina, un titolo principale.
- `expect(supabase).toBe(fakeSupabase)` — il `supabase` che importano le pagine è **lo stesso oggetto** del mock. Se `vi.mock` sparisse, questo test diventerebbe rosso.
- `for (const project of fakeProjects) { ... findByRole('heading', { level: 2, name: project.title }) }` — la pagina Portfolio mostra un `<h2>` per ogni racconto: cerchiamo i titoli finti. Qui `await` serve davvero: i racconti arrivano **dopo** il primo disegno della pagina (prima compare «Caricamento dei racconti…»).
- `expect(fakeSupabase.from).toHaveBeenCalledWith('projects')` — la spia conferma che la pagina ha chiesto proprio la tabella `projects`.

**Perché**: si chiama «test di fumo» dal collaudo degli impianti: accendi e guardi se esce fumo. Non controlla
ogni dettaglio, controlla che la pagina si accenda. Il nome del titolo però conta: l'abbiamo provato scambiando
`/studio` con la pagina About in `App.tsx`, e il test di `/studio` è diventato rosso. Un test che controllasse solo
«c'è un h1» sarebbe rimasto verde, perché anche About ha un h1.

## Mettiti alla prova

### Quiz — Perché in `setup.ts` scriviamo `cleanup()` a mano dentro `afterEach`?

- [ ] Perché React 19 non sa smontare i componenti da solo.
- [x] Perché importiamo `afterEach` da `vitest` senza l'opzione `globals`, e Testing Library pulisce da sola solo se trova un `afterEach` globale.
- [ ] Perché `cleanup()` svuota i dati finti di `supabaseMock.ts`.

**Spiegazione**: Testing Library, quando viene caricata, guarda se esiste una funzione `afterEach` «globale» (disponibile
ovunque senza import). Con Vitest questo succede solo se in configurazione c'è `globals: true`, che non abbiamo
messo. Senza `cleanup()` la pagina del test precedente resterebbe nel documento e il test dopo troverebbe due `<h1>`.
I dati finti non c'entrano: non cambiano mai.

### Completa — la riga che collega il mock a tutte le pagine

```ts
// in src/test/setup.ts
vi.mock(___, () => import('./supabaseMock'));
```

**Soluzione**: `'../services/supabaseClient'`

**Spiegazione**: il percorso si scrive partendo dal file in cui si trova la riga, cioè `src/test/`: `..` sale in
`src/`, poi `services/supabaseClient`. Deve indicare il file **vero** che le pagine importano: è quello che
Vitest sostituisce con il mock.

### Trova l'errore — un test che fallisce anche se la pagina funziona

```tsx
it('/progetti mostra il primo racconto finto', () => {
    renderWithRouter(<App />, { route: '/progetti' });
    expect(screen.getByRole('heading', { level: 2, name: 'Matrimonio di prova in villa' })).toBeInTheDocument();
});
```

**Soluzione**: riga 3

**Spiegazione**: subito dopo `renderWithRouter` la pagina mostra ancora «Caricamento dei racconti…»: i racconti
arrivano un attimo dopo, quando la richiesta (finta) a Supabase risponde. `getByRole` guarda **solo adesso** e
non aspetta, quindi non trova il titolo (l'abbiamo provato: l'errore riporta proprio «Caricamento dei racconti…»).
La correzione: rendere il test `async` e usare `findByRole`, che aspetta:
`expect(await screen.findByRole('heading', { level: 2, name: 'Matrimonio di prova in villa' })).toBeInTheDocument();`

### Spiega a parole tue — Perché i test usano un Supabase finto invece di quello vero?

**Punti chiave**:

- I test non devono dipendere da internet, da una password o da che cosa c'è oggi nel database: con dati finti danno sempre lo stesso risultato, anche sul server della CI.
- Il database vero contiene i lavori veri: un test non deve poterli leggere, cambiare o cancellare.
- Il mock è un posto solo (`src/test/supabaseMock.ts`): se una pagina chiede una tabella nuova, si aggiunge lì.
- Il blocco di `fetch` nel setup trasforma la regola in un controllo: se qualcosa prova a uscire in rete, il test diventa rosso.

## Cosa hai imparato

- **Test di fumo**: un controllo veloce che ogni pagina si accenda e mostri il titolo giusto; non prova ogni dettaglio, ma ferma subito le rotture grosse.
- **jsdom**: un browser finto senza schermo; quello che non ha (`IntersectionObserver`, `matchMedia`, `scrollTo`, `elementsFromPoint`) va simulato nel setup.
- **Mock con `vi.mock`**: sostituisce un file con un altro in tutti i test; le pagine non se ne accorgono.
- **`vi.fn`**: una funzione spia che fa il suo lavoro e si ricorda chi l'ha chiamata.
- **`getBy…` contro `findBy…`**: `getBy` guarda adesso, `findBy` aspetta; per ciò che arriva dopo (dati, animazioni) serve `findBy` con `await`.
- **Un test deve poter diventare rosso**: si prova togliendo la riga che protegge (il mock, una route); se resta verde, non sta controllando niente.
