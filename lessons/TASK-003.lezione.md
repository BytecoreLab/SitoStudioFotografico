# Lezione — Una pagina di prova dei font che esiste solo mentre sviluppi

## In parole semplici

Per scegliere i font del sito serve vederli sul sito vero: sulle foto, sulla salvia, nei pulsanti. Abbiamo
costruito una pagina di prova, `/__specimen`, con un pannello che cambia coppia di font, peso dei titoli, uso
dell'oro e stile dei pulsanti. È come il campionario delle stoffe in sartoria: serve al cliente per scegliere,
ma non finisce nell'abito. Per questo la pagina esiste solo con `npm run dev` e uno script controlla che non
arrivi mai nel sito pubblicato.

## Prova a prevedere

In `App.tsx` la pagina si carica così: `import.meta.env.DEV ? lazy(() => import('./dev/Specimen')) : null`.
Quando lanci `npm run build`, nella cartella `dist/` ci sarà un file `Specimen-….js`, anche se nessuno può
aprirlo?

**Risposta**: no. Nella build di produzione Vite sostituisce `import.meta.env.DEV` con `false` *prima* di
impacchettare. La riga diventa `false ? lazy(...) : null`: il ramo con l'`import()` non può mai essere scelto,
quindi il minificatore lo cancella e Vite non vede più nessun `import('./dev/Specimen')` da cui creare un file.
Se avessimo scritto un `import Specimen from './dev/Specimen'` in cima al file, il codice sarebbe entrato nella
build anche senza route: gli import statici si includono sempre.

## Passo 1 — La route che esiste solo in sviluppo

**File**: `src/App.tsx` (modifica)

```tsx
import { lazy, Suspense } from 'react';
// ... gli altri import di prima ...

// Specimen tipografico (TASK-003): esiste solo con `npm run dev`.
// Nella build di produzione import.meta.env.DEV vale false: Specimen è null, la route non c'è
// e Vite non crea nemmeno il file della pagina (lo controlla scripts/verifica-specimen.mjs).
const Specimen = import.meta.env.DEV ? lazy(() => import('./dev/Specimen')) : null;

function App() {
    return (
        // ...
                <Routes>
                    {/* ... le route di prima ... */}
                    {Specimen && (
                        <Route path="/__specimen" element={<Suspense fallback={null}><Specimen /></Suspense>} />
                    )}
                </Routes>
        // ...
    );
}
```

**Riga per riga**

- `import { lazy, Suspense } from 'react';` — due strumenti di React: `lazy` carica un componente solo quando
  serve, `Suspense` dice che cosa mostrare mentre arriva.
- `import.meta.env.DEV` — una costante che Vite riempie da solo: `true` con `npm run dev`, `false` nella build.
- `? lazy(() => import('./dev/Specimen')) : null` — in sviluppo prepara il caricamento «pigro» della pagina; in
  produzione `Specimen` vale `null`.
- `import('./dev/Specimen')` — un import *dinamico*: è una funzione che parte solo quando viene chiamata. È
  questo che permette a Vite di toglierlo del tutto.
- `{Specimen && (...)}` — se `Specimen` è `null`, l'espressione vale `null` e React Router la ignora: la route
  semplicemente non esiste.
- `<Suspense fallback={null}>` — mentre il file della pagina arriva non mostriamo niente (è una pagina per noi,
  non serve uno spinner).

**Perché**: si poteva fare una cartella o un progetto a parte, ma la prova deve usare gli stessi stili, le
stesse foto e lo stesso header del sito. Così è dentro il sito, ma solo per chi sviluppa.

## Passo 2 — I font candidati descritti come dati

**File**: `src/dev/Specimen.tsx` (già scritto) — un estratto

```tsx
interface FontChoice {
    label: string;
    stack: string;          // valore di font-family, con i ripieghi
    href: string | null;    // foglio di stile di Google Fonts; null per i font di sistema
    weights: number[];      // pesi disponibili per i titoli
    accentWeight: number;   // peso delle parole accentate
    hasItalic: boolean;
    licenza: string;
    note: string;
}

const SERIFS = {
    playfair: {
        label: 'Playfair',
        stack: "'Playfair', Georgia, serif",
        href: `${GF}Playfair:ital,opsz,wght@0,5..1200,300..900;1,5..1200,300..900`,
        weights: [300, 400, 500, 600],
        accentWeight: 500,
        hasItalic: true,
        licenza: 'SIL OFL 1.1',
        note: 'Playfair 2.0: alto contrasto e dimensione ottica fino a 1200...',
    },
    // cormorant, bodoni, gilda, georgia: stessa forma
} satisfies Record<string, FontChoice>;

type SerifId = keyof typeof SERIFS;
```

**Riga per riga**

- `interface FontChoice` — la «scheda» di ogni font: TypeScript controlla che tutti abbiano gli stessi campi.
- `stack: "'Playfair', Georgia, serif"` — se Playfair non è ancora arrivato, il browser usa Georgia: la pagina
  non resta mai senza testo.
- `opsz,wght@0,5..1200,300..900` — chiediamo a Google Fonts gli *assi* variabili: dimensione ottica da 5 a 1200
  e peso da 300 a 900. Con la dimensione ottica le aste dei titoli enormi restano sottili.
- `satisfies Record<string, FontChoice>` — controlla che ogni voce rispetti la scheda **senza** perdere i nomi
  precisi delle chiavi (`playfair`, `bodoni`…).
- `type SerifId = keyof typeof SERIFS` — il tipo «uno dei nomi dei serif» nasce dai dati: se aggiungi un font,
  il tipo si aggiorna da solo.

**Perché**: il pannello, le note e l'elenco delle licenze leggono tutti la stessa tabella. Un font nuovo si
prova aggiungendo una voce, senza toccare il resto.

## Passo 3 — Caricare i font e passarli al CSS

**File**: `src/dev/Specimen.tsx` (già scritto) — un estratto

```tsx
function useFontSheets(hrefs: string[]) {
    useEffect(() => {
        const links = hrefs.map(href => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href;
            document.head.appendChild(link);
            return link;
        });
        return () => links.forEach(link => link.remove());
    }, [hrefs]);
}

// dentro il componente
const vars = {
    '--sp-serif': serif.stack,
    '--sp-sans': sans.stack,
    '--sp-title-weight': scelte.peso,
    '--sp-accent-weight': serif.accentWeight,
} as CSSProperties;

<div className="specimen" style={vars} data-oro={scelte.oro} data-pulsanti={scelte.pulsanti}>
```

**Riga per riga**

- `useEffect(() => { ... }, [hrefs])` — il codice parte dopo che la pagina è comparsa.
- `document.createElement('link')` … `appendChild(link)` — aggiunge nel `<head>` un `<link rel="stylesheet">`
  per ogni font, come se l'avessimo scritto in `index.html`.
- `return () => links.forEach(link => link.remove())` — la «pulizia»: quando lasci `/__specimen` i fogli dei
  font se ne vanno, e il resto del sito non li scarica.
- `'--sp-serif': serif.stack` — una *variabile CSS*: React la scrive nello `style` del contenitore e tutto il
  CSS sotto la può usare con `var(--sp-serif)`.
- `as CSSProperties` — TypeScript non conosce i nomi delle variabili inventate da noi: gli diciamo che va bene.
- `data-oro={scelte.oro}` — un attributo che il CSS può leggere con `[data-oro='parco']`: per cambiare stile
  non serve cambiare classi.

**Perché**: lo stato React decide, il CSS disegna. Cambiare un font è cambiare una variabile, non riscrivere
cento regole.

## Passo 4 — I colori decisi dal fondo

**File**: `src/dev/specimen.css` (già scritto) — un estratto

```css
.specimen .sp-on-light {
    --ink: var(--sp-text);
    --eyebrow: var(--sp-gold-text);   /* oro scuro: 5,28:1 sul chiaro */
}

.specimen .sp-on-sage {
    --ink: var(--sp-text);
    --eyebrow: var(--sp-text);        /* sulla salvia l'oro non si legge */
}

.specimen .sp-on-dark {
    --ink: #FFFFFF;
    --eyebrow: var(--sp-gold);        /* oro chiaro: 5,63:1 sullo scuro */
}

.specimen .sp-eyebrow { color: var(--eyebrow); }
.specimen .sp-button  { color: var(--ink); border: 1px solid currentColor; }

.specimen .sp-h2 { font-size: clamp(2rem, 1.25rem + 3vw, 3.5rem); }
```

**Riga per riga**

- `.sp-on-light`, `.sp-on-sage`, `.sp-on-dark` — ogni sezione dichiara su che fondo sta e fissa i suoi
  «inchiostri».
- `--eyebrow: var(--sp-gold-text)` — sul chiaro l'etichetta usa l'oro scuro `#7D6218`, che si legge; l'oro
  `#C9A84C` sul chiaro arriva solo a 2,09:1.
- `.sp-eyebrow { color: var(--eyebrow); }` — l'etichetta non sa su che fondo si trova: prende il colore che il
  fondo le ha preparato.
- `border: 1px solid currentColor` — il contorno del pulsante ha sempre il colore del suo testo.
- `clamp(2rem, 1.25rem + 3vw, 3.5rem)` — il titolo cresce con lo schermo, ma mai sotto 32 px né sopra 56 px.

**Perché**: lo stesso pulsante funziona su chiaro, salvia, scuro e foto senza varianti scritte a mano. È lo
schema che TASK-004 porterà nei componenti veri.

## Passo 5 — Il controllo che la pagina non arrivi in produzione

**File**: `scripts/verifica-specimen.mjs` (già scritto) — un estratto

```js
const SEGNI = ['__specimen', 'Specimen tipografico', 'fonts.googleapis.com'];

async function costruisci(mode) {
    process.env.NODE_ENV = mode === 'production' ? 'production' : 'development';
    const outDir = await mkdtemp(path.join(tmpdir(), `specimen-${mode}-`));
    try {
        await build({ mode, logLevel: 'error', build: { outDir, emptyOutDir: true } });
        // ... legge ogni file .html/.js/.css e cerca i SEGNI ...
        return trovati;
    } finally {
        await rm(outDir, { recursive: true, force: true });
    }
}

const controllo = await costruisci('development');   // qui la pagina DEVE esserci
const produzione = await costruisci('production');   // qui NON deve esserci
process.exit(ok ? 0 : 1);
```

**Riga per riga**

- `SEGNI` — parole che esistono solo nella pagina di prova: il percorso, il titolo del pannello, l'indirizzo di
  Google Fonts.
- `process.env.NODE_ENV = ...` — è ciò che decide il valore di `import.meta.env.DEV` nella build.
- `mkdtemp(...)` — una cartella temporanea nuova: `dist/` non viene toccata.
- `build({ mode, ... })` — la stessa build di `npm run build`, chiamata da codice.
- `finally { await rm(...) }` — la cartella temporanea si cancella anche se qualcosa va storto.
- `costruisci('development')` — la **prova di controllo**: se qui i segni non si trovassero, vorrebbe dire che
  cerchiamo le parole sbagliate, e il controllo vero passerebbe sempre senza dimostrare niente.
- `process.exit(ok ? 0 : 1)` — il codice d'uscita 1 fa fallire la CI.

**Perché**: «la route non è nella build» è una promessa facile da rompere per sbaglio (basta un import in
cima ad `App.tsx`). Abbiamo provato a togliere la condizione `DEV`: lo script ha trovato subito il file
`Specimen-….js` ed è uscito con 1.

## Mettiti alla prova

### Quiz — Perché sulla fascia salvia l'etichetta non è d'oro?

- [ ] Perché l'oro sulla salvia è troppo vistoso
- [x] Perché l'oro `#C9A84C` sulla salvia `#B8BDB0` ha un contrasto di 1,19:1 e non si legge
- [ ] Perché il riferimento non usa mai l'oro

**Spiegazione**: le regole WCAG chiedono almeno 4,5:1 per il testo piccolo. Sulla salvia solo l'antracite
`#2B2A27` ci arriva (7,48:1); anche il bianco si ferma a 1,92:1.

### Completa — la route di sviluppo

```tsx
const Specimen = import.meta.env.___ ? lazy(() => import('./dev/Specimen')) : null;
```

**Soluzione**: `DEV`

**Spiegazione**: `import.meta.env.DEV` vale `true` solo con `npm run dev`. Con `PROD` la pagina esisterebbe
solo nel sito pubblicato: l'esatto contrario di quello che vogliamo.

### Trova l'errore — la pagina di prova finisce nella build

```tsx
import Specimen from './dev/Specimen';

const showSpecimen = import.meta.env.DEV;

{showSpecimen && <Route path="/__specimen" element={<Specimen />} />}
```

**Soluzione**: riga 1

**Spiegazione**: un import statico in cima al file entra sempre nel pacchetto, anche se la route non viene mai
mostrata: in produzione la route sparisce, ma il codice e il CSS della pagina (con l'indirizzo di Google Fonts)
restano dentro il JavaScript del sito. La correzione è l'import dinamico dentro la condizione:
`const Specimen = import.meta.env.DEV ? lazy(() => import('./dev/Specimen')) : null;`.

### Spiega a parole tue — Perché lo script fa anche una build di sviluppo, se a noi interessa solo la produzione?

**Punti chiave**:

- un controllo che cerca qualcosa può passare anche perché cerca la cosa sbagliata
- la build di sviluppo dimostra che i segni scelti si trovano davvero quando la pagina c'è
- così un «verde» in produzione significa «la pagina non c'è», non «lo script è cieco»

## Cosa hai imparato

- **`import.meta.env.DEV`**: una costante che Vite sostituisce prima di impacchettare; il codice nel ramo
  impossibile sparisce dalla build.
- **Import dinamico**: `import()` dentro una condizione può essere eliminato, un `import` in cima al file no.
- **Variabili CSS dal fondo**: ogni fascia fissa i suoi inchiostri (`--ink`, `--eyebrow`) e i componenti li
  usano senza sapere dove sono.
- **`clamp(min, ideale, max)`**: una misura che cresce con lo schermo restando fra due limiti.
- **Prova di controllo**: un test che cerca un'assenza deve prima dimostrare di saper vedere la presenza.
