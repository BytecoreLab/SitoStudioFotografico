# Lezione — Un design system nel codice: token, font, movimento e componenti condivisi

> Lezione di ripasso di [TASK-004](../tasks/TASK-004.md). Il codice è **già scritto**: qui lo ripercorri
> nell'ordine in cui conviene leggerlo. Esito completo in [TASK-004.esito.md](../tasks/TASK-004.esito.md).

## In parole semplici

Fino a ieri ogni pagina si scriveva da sé i suoi colori, i suoi titoli in Georgia e le sue animazioni: l'oro
`#C9A84C` compariva in dieci posti, le stesse animazioni erano copiate in tre file. Abbiamo costruito una
**cassetta degli attrezzi**: i valori (colori, font, misure) stanno in un solo file, le animazioni in un altro, e
i pezzi ricorrenti (titolo, etichetta, pulsante, citazione, fascia salvia…) sono componenti pronti. È come una
tipografia con i caratteri in cassetta: chi compone una pagina prende il pezzo giusto invece di intagliarne uno
nuovo, e se domani cambia l'oro si cambia una riga sola.

## Prova a prevedere

Nella fascia salvia del catalogo (Portfolio) c'è un'etichetta scritta così:

```tsx
<SageBand deep>
    <Eyebrow>Catalogo dei lavori</Eyebrow>
</SageBand>
```

`Eyebrow` senza `tone` è d'oro. **Di che colore esce il testo sulla salvia, e perché?**

**Risposta**: esce **antracite** (`#2B2A27`), non oro. L'Eyebrow d'oro non usa un colore fisso ma la variabile
`--gold-ink`; `SageBand` aggiunge la classe `.on-sage`, che dentro la fascia cambia `--gold-ink` in antracite.
L'oro sulla salvia varrebbe 1,2:1, cioè illeggibile: così l'errore non può capitare nemmeno per distrazione.

## Passo 1 — I token: ogni valore in un posto solo

**File**: `src/styles/tokens.css` (già scritto) — le parti che contano

```css
:root {
    --bg-primary: #F4F5F0;
    --bg-sage: #B8BDB0;
    --text-primary: #2B2A27;
    --gold: #C9A84C;             /* linee, lineette, cornici, virgolette, testo SU SCURO (5,63:1) */
    --gold-text: #7D6218;        /* testo oro sul chiaro: 5,28:1 su --bg-primary */

    --gold-ink: var(--gold-text);

    --font-display: 'Playfair Variable', 'Playfair', Georgia, serif;
    --font-sans: 'Jost Variable', 'Jost', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --weight-display: 300;
    --weight-accent: 500;

    --fs-hero: clamp(3rem, 2rem + 5.5vw, 6.25rem);
    --fs-h2: clamp(2rem, 1.25rem + 3vw, 3.5rem);

    --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}

.on-dark {
    --gold-ink: var(--gold);
    color: var(--text-on-dark);
}

.on-sage {
    --gold-ink: var(--text-primary);
    color: var(--text-primary);
}
```

**Riga per riga**

- `:root { ... }` — `:root` è la radice della pagina (l'elemento `<html>`): una variabile definita qui vale in
  tutto il sito.
- `--gold: #C9A84C;` — una **variabile CSS** (si chiamano anche *custom property*): il nome comincia con due
  trattini, il valore si legge altrove con `var(--gold)`.
- `--gold-text: #7D6218;` — un oro più scuro, nuovo: l'oro normale sul fondo chiaro vale 2,09:1 e il testo piccolo
  ne vuole almeno 4,5. Questo arriva a 5,28.
- `--gold-ink: var(--gold-text);` — una variabile che **rimanda a un'altra**. È "l'oro giusto per il testo qui";
  di partenza, sul chiaro, è l'oro scuro.
- `--font-display: 'Playfair Variable', 'Playfair', Georgia, serif;` — l'elenco dei font in ordine di preferenza:
  se Playfair non è ancora arrivato, il browser usa Georgia, poi un serif qualunque.
- `--weight-accent: 500;` — il peso delle parole accentate nei titoli: l'ADR dice che l'accento è il peso, non l'oro.
- `--fs-hero: clamp(3rem, 2rem + 5.5vw, 6.25rem);` — `clamp(minimo, ideale, massimo)`: la misura ideale cresce con
  la larghezza dello schermo (`vw`), ma non scende sotto 48 px e non supera 100 px.
- `--ease-out: cubic-bezier(...)` — la "curva" delle animazioni: parte veloce e si posa piano.
- `.on-dark { --gold-ink: var(--gold); ... }` — dentro un elemento con questa classe la variabile cambia valore:
  sullo scuro l'oro chiaro si legge (5,63:1). Le variabili CSS **si ereditano**: tutto ciò che sta dentro vede il
  nuovo valore.
- `.on-sage { --gold-ink: var(--text-primary); ... }` — sulla salvia "l'oro per il testo" diventa antracite.

**Perché**: un valore scritto una volta sola non può andare fuori sincrono. E con `--gold-ink` il colore giusto
lo sceglie il fondo, non la memoria di chi scrive la pagina.

## Passo 2 — I font serviti dal sito stesso

**File**: `src/styles/fonts.css` (già scritto) — una delle tre dichiarazioni

```css
@font-face {
    font-family: 'Playfair Variable';
    font-style: normal;
    font-display: swap;
    font-weight: 300 900;
    src: url('@fontsource-variable/playfair/files/playfair-latin-opsz-normal.woff2') format('woff2-variations');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, /* … */ U+FFFD;
}
```

**File**: `src/main.tsx` (modifica)

```tsx
// Font in self-hosting (Fontsource, solo latino): importati una volta sola, qui
import './styles/fonts.css'
import './styles/index.css'
```

**Riga per riga**

- `@font-face { ... }` — insegna al browser un font nuovo: come si chiama e dove trovare il file.
- `font-family: 'Playfair Variable';` — il nome con cui lo chiamiamo in `--font-display`.
- `font-display: swap;` — mentre il file arriva, il testo si vede subito in Georgia; poi si "scambia".
- `font-weight: 300 900;` — è un font **variabile**: un solo file contiene tutti i pesi da 300 a 900.
- `src: url('@fontsource-variable/playfair/files/...woff2')` — il file sta nel pacchetto npm in `node_modules`;
  Vite lo copia in `dist/assets` durante la build. Niente Google Fonts: il sito serve i font da sé.
- `opsz` nel nome del file — contiene anche la **dimensione ottica**: nei titoli enormi le aste diventano
  finissime, nei piccoli più robuste. È il motivo per cui l'operatore ha scelto Playfair.
- `unicode-range: U+0000-00FF, ...` — l'alfabeto latino, lettere accentate italiane comprese. Dichiariamo solo
  questo (l'ADR lo chiede): il CSS di Fontsource ne avrebbe dichiarati cinque, cirillico compreso.
- `import './styles/fonts.css'` in `main.tsx` — un solo import, nel punto d'ingresso del sito: ogni pagina ne
  approfitta.

**Perché**: font in locale = niente richieste a server esterni (privacy, velocità) e lo stesso aspetto su ogni
computer. Pesi misurati: 107 kB Playfair, 26 kB Jost; il corsivo (62 kB) si scarica solo dove serve.

## Passo 3 — I preset di movimento

**File**: `src/lib/motion.ts` (già scritto) — le parti che contano

```ts
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const motionPresets: MotionPresets = {
    group: stagger(),
    fadeUp: {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_OUT } },
    },
    // reveal, zoom, heroCaptionGroup, heroCaptionItem, lineGrow, frameIn ...
};

const fadeOnly: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: REDUCED_FADE },
};

export const reducedMotionPresets: MotionPresets = {
    group: stagger({ step: 0.06 }),
    fadeUp: fadeOnly,
    reveal: fadeOnly,
    zoom: still,
    // ...
};

export function getMotionPresets(reduce: boolean | null): MotionPresets {
    return reduce ? reducedMotionPresets : motionPresets;
}

export function useMotionPresets(): MotionPresets {
    return getMotionPresets(useReducedMotion());
}
```

**Riga per riga**

- `export const EASE_OUT = [...] as const;` — la stessa curva di `--ease-out`, nel formato che vuole Framer Motion.
  `as const` dice a TypeScript "sono quattro numeri fissi", non un array qualsiasi.
- `fadeUp: { hidden: {...}, show: {...} }` — una **Variant** di Framer Motion: due stati con un nome. Prima
  dell'ingresso l'elemento è trasparente e 24 px più in basso; dopo, al suo posto.
- `group: stagger()` — un "direttore d'orchestra": non si muove, fa partire i figli uno dopo l'altro (0,12 s).
- `const fadeOnly: Variants = { hidden: { opacity: 0 }, ... }` — la versione **ridotta**: solo dissolvenza,
  niente spostamenti. È per chi ha attivato "riduci animazioni" nel sistema (a volte il movimento dà nausea).
- `reducedMotionPresets` — **gli stessi nomi** della versione piena: la pagina scrive `m.fadeUp` e non deve sapere
  quale delle due riceve.
- `getMotionPresets(reduce)` — una funzione pura: dato sì/no restituisce un set o l'altro. È facile da testare.
- `useMotionPresets()` — l'**hook**: `useReducedMotion()` di Framer legge la preferenza del sistema, e noi
  passiamo la risposta a `getMotionPresets`. Il nome comincia con `use` perché è un hook di React.

**Perché**: prima `fadeUp`, `reveal` e `zoom` erano copiati in Home, Projects e PhotoStrip. Ora c'è una copia sola,
e la riduzione per chi la chiede arriva a tutte le pagine insieme.

## Passo 4 — DisplayHeading: livello e misura sono due cose diverse

**File**: `src/components/ui/DisplayHeading.tsx` (già scritto)

```tsx
export interface DisplayHeadingProps {
    level: 1 | 2 | 3;
    size: 'hero' | 'section' | 'statement';
    children: ReactNode;
    uppercase?: boolean;
    align?: 'left' | 'center';
    id?: string;
    className?: string;
}

export default function DisplayHeading({ level, size, children, uppercase = false, align, id, className }: DisplayHeadingProps) {
    const Tag = `h${level}` as const;

    return (
        <Tag
            id={id}
            className={cx(
                'display-heading',
                `display-heading--${size}`,
                uppercase && 'is-uppercase',
                align && `is-${align}`,
                className,
            )}
        >
            {children}
        </Tag>
    );
}
```

**Riga per riga**

- `level: 1 | 2 | 3;` — un **tipo unione**: TypeScript accetta solo 1, 2 o 3. Scrivere `level={4}` è un errore
  prima ancora di aprire il browser.
- `size: 'hero' | 'section' | 'statement';` — l'aspetto. È separato dal livello: un h2 può essere enorme, un h1
  più piccolo. Il livello serve a chi naviga con lo screen reader (la struttura), la misura all'occhio.
- `uppercase?: boolean;` — il `?` vuol dire facoltativo. Se manca, `uppercase = false` dà il valore di partenza.
- `` const Tag = `h${level}` as const; `` — costruisce il nome del tag: con `level` 2 diventa `'h2'`. In JSX un
  nome che comincia con la maiuscola (`Tag`) può contenere un tag HTML: `<Tag>` diventa `<h2>`.
- `cx('display-heading', ..., uppercase && 'is-uppercase', ...)` — `cx` (in `src/lib/cx.ts`) unisce i nomi di
  classe e salta quelli "spenti": se `uppercase` è `false`, `false && '...'` vale `false` e viene scartato.
- `` `display-heading--${size}` `` — la classe della misura: `display-heading--hero`, `--section` o `--statement`.

Nel CSS accanto (`DisplayHeading.css`) la riga che fa le parole accentate:

```css
.display-heading em {
    font-style: normal;
    font-weight: var(--weight-accent);
}
```

- `.display-heading em` — ogni `<em>` dentro il titolo.
- `font-style: normal;` — `<em>` di solito è corsivo: qui no, l'ADR vuole l'accento col peso.
- `font-weight: var(--weight-accent);` — Playfair 500, più pieno del 300 intorno.

**Perché**: `<em>` è anche il tag giusto per il significato ("questa parola ha enfasi"), quindi lo screen reader
e il motore di ricerca capiscono la stessa cosa che vede l'occhio.

## Passo 5 — OutlineButton: un link o un pulsante, mai tutti e due

**File**: `src/components/ui/OutlineButton.tsx` (già scritto) — il cuore

```tsx
interface LinkButtonProps extends CommonProps {
    to: string;
    onClick?: never;
}

interface ActionButtonProps extends CommonProps {
    onClick: MouseEventHandler<HTMLButtonElement>;
    to?: never;
}

export type OutlineButtonProps = LinkButtonProps | ActionButtonProps;

export default function OutlineButton(props: OutlineButtonProps) {
    const { children, tone = 'dark', className } = props;
    const classes = cx('outline-button', `outline-button--${tone}`, className);

    if (props.to !== undefined) {
        return <Link to={props.to} className={classes}>{children}</Link>;
    }

    return (
        <button type="button" className={classes} onClick={props.onClick}>
            {children}
        </button>
    );
}
```

**Riga per riga**

- `onClick?: never;` — `never` è "nessun valore possibile": un link **non può** avere anche `onClick`.
- `type OutlineButtonProps = LinkButtonProps | ActionButtonProps;` — o l'uno o l'altro. Si chiama *unione
  discriminata*: TypeScript capisce quale dei due stai usando guardando se c'è `to`.
- `if (props.to !== undefined)` — se c'è un indirizzo, il pulsante è un `<Link>` di React Router: porta a un'altra
  pagina senza ricaricare il sito.
- `<button type="button" ...>` — altrimenti un vero pulsante. `type="button"` evita che, dentro un modulo, il
  pulsante lo invii per sbaglio (il tipo predefinito di `<button>` è `submit`).

Nel CSS (`OutlineButton.css`):

```css
@media (hover: hover) {
    .outline-button:hover { opacity: 1; background-color: var(--ink); color: var(--paper); }
}

.outline-button:focus-visible {
    outline: 2px solid var(--gold-ink);
    outline-offset: 3px;
}
```

- `@media (hover: hover)` — solo sui dispositivi con un mouse: sul telefono il "passaggio" resterebbe attaccato
  dopo il tocco.
- `:focus-visible` — il contorno compare quando ci arrivi con il **tasto Tab**, non quando clicchi.
- `var(--gold-ink)` — di nuovo l'oro che dipende dal fondo: scuro sul chiaro, chiaro sulla foto. Abbiamo
  controllato nel browser: `#7D6218` sui racconti, `#C9A84C` sull'invito.

**Perché**: "un link per andare, un pulsante per fare". La tastiera e lo screen reader li trattano in modo
diverso (Invio sul link, Invio e Spazio sul pulsante): usare il tag giusto è metà dell'accessibilità.

## Passo 6 — SageBand: la fascia che non permette errori

**File**: `src/components/ui/SageBand.tsx` e `SageBand.css` (già scritti)

```tsx
<Tag
    id={id}
    aria-labelledby={labelledBy}
    className={cx('sage-band', 'on-sage', deep && 'sage-band--deep', className)}
>
    {children}
</Tag>
```

```css
.sage-band {
    --text-secondary: var(--text-on-sage-soft);
    background: var(--bg-sage);
    padding: var(--space-section) var(--gutter);
}
```

**Riga per riga**

- `'on-sage'` — la classe di contesto del Passo 1: dentro la fascia `--gold-ink` diventa antracite (la risposta
  della previsione).
- `aria-labelledby={labelledBy}` — collega la sezione al suo titolo: chi naviga "per sezioni" con lo screen reader
  sente "Matrimoni & Eventi, regione".
- `--text-secondary: var(--text-on-sage-soft);` — anche il grigio dei testi secondari si adatta: `#5E6159` sulla
  salvia scende a 3,29:1, `#3F423C` arriva a 5,32:1.

**Perché**: il catalogo del Portfolio aveva il testo **bianco** sulla salvia piena (2,28:1). Con `SageBand`
diventa antracite da solo: è la regola dell'ADR, applicata dal componente invece che dalla buona volontà.

## Passo 7 — La pagina usa i pezzi

**File**: `src/pages/Home.tsx` (modifica) — le scritte della hero

```tsx
const m = useMotionPresets();
// ...
<motion.div variants={m.heroCaptionItem}>
    <Eyebrow className="hero__role">Wedding Photographer</Eyebrow>
</motion.div>
<motion.div variants={m.heroCaptionItem}>
    <DisplayHeading level={1} size="hero" className="hero__title">
        Emozioni da<br />rivivere per sempre.
    </DisplayHeading>
</motion.div>
<motion.div variants={m.heroCaptionItem}>
    <OutlineButton to="/progetti" tone="light">Scopri il Portfolio</OutlineButton>
</motion.div>
```

**Riga per riga**

- `const m = useMotionPresets();` — una sola riga al posto delle sette `Variants` che c'erano in cima al file.
- `<motion.div variants={m.heroCaptionItem}>` — il contenitore animato. I componenti `ui` restano semplici (non si
  animano da soli): l'animazione la sceglie la pagina, avvolgendoli.
- `className="hero__title"` — i componenti non hanno margini esterni: lo spazio sotto il titolo (`2.5rem`, come
  prima) lo decide `home.css`. Prima era scritto "in linea" dentro `style={{ ... }}`.
- `tone="light"` — sulla foto il pulsante è bianco. Prima era d'oro: l'operatore ha scelto pulsanti neutri.

E in `home.css` la hero diventa una zona scura:

```css
.hero {
    --gold-ink: var(--gold);
    color: var(--text-on-dark);
}
```

- Stessa idea di `.on-dark`: le etichette della hero restano d'oro chiaro, come prima, perché lì si leggono.

## Passo 8 — Il test che controlla il contrasto

**File**: `src/styles/tokens.test.ts` (nuovo, già scritto)

```ts
import tokensCss from './tokens.css?raw';
import { contrastRatio, readColorTokens } from '../test/contrast';

const tokens = readColorTokens(tokensCss);

it('--gold-text su --bg-primary arriva almeno a 4,5:1', () => {
    expect(contrastRatio(tokens['gold-text'], tokens['bg-primary'])).toBeGreaterThanOrEqual(4.5);
});
```

**Riga per riga**

- `import tokensCss from './tokens.css?raw';` — `?raw` chiede a Vite il file **come testo**. Così il test legge i
  colori veri, non una copia scritta a mano che potrebbe divergere. (In `vite.config.ts` abbiamo detto a Vitest
  di leggere davvero questi due CSS: di solito li sostituisce con una stringa vuota.)
- `readColorTokens(tokensCss)` — una regola (espressione regolare) trova tutte le righe `--nome: #RRGGBB;` e le
  mette in un oggetto: `tokens['gold-text']` vale `'#7D6218'`.
- `contrastRatio(a, b)` — la formula WCAG: calcola quanta luce "pesa" ogni colore per l'occhio e ne fa il rapporto,
  da 1 (uguali) a 21 (nero su bianco).
- `toBeGreaterThanOrEqual(4.5)` — la soglia per il testo normale.

**Perché**: abbiamo fatto la **prova di controllo**: cambiando per un attimo `--gold-text` con l'oro decorativo,
il test è diventato rosso (2 test falliti), poi abbiamo rimesso il valore. Un test che non sa diventare rosso non
protegge niente.

## Mettiti alla prova

### Quiz — Perché `DisplayHeading` ha sia `level` sia `size`?

- [ ] Perché React non sa creare un `<h2>` senza un numero
- [x] Perché il livello è la struttura della pagina (per screen reader e motori di ricerca) e la misura è solo l'aspetto
- [ ] Perché `size` decide quale font scaricare

**Spiegazione**: in una pagina c'è un solo h1 e i titoli scendono in ordine (h2, h3), ma a volte un h2 deve essere
enorme e un h1 più piccolo. Separare le due cose permette di avere la struttura giusta e l'aspetto voluto.

### Completa — Un invito su foto verso i contatti

```tsx
<CtaBand
    title={<>Raccontiamo insieme<br />il vostro giorno</>}
    ___="/contatti"
    linkLabel="Verifica la disponibilità"
    image={fotoInvito}
/>
```

**Soluzione**: `linkTo`

**Spiegazione**: il contratto di `CtaBand` è `{ eyebrow?, title, linkTo, linkLabel, image }`; dentro, `linkTo`
diventa il `to` di un `OutlineButton` chiaro.

### Trova l'errore — Una sezione che si anima solo a volte

```tsx
export default function Invito({ semplice }: { semplice: boolean }) {
    const titolo = <DisplayHeading level={2} size="section">Scrivimi</DisplayHeading>;
    if (semplice) return titolo;
    const m = useMotionPresets();
    return <motion.div variants={m.fadeUp}>{titolo}</motion.div>;
}
```

**Soluzione**: riga 4

**Spiegazione**: `useMotionPresets` è un hook, e gli hook vanno chiamati **sempre, nello stesso ordine**, in cima al
componente: mai dopo un `return` anticipato o dentro un `if`. React ricorda gli hook per posizione; se una volta
la riga 4 viene saltata, l'ordine cambia e lo stato si mescola (ESLint lo segnala con la regola
`react-hooks/rules-of-hooks`). Correzione: sposta `const m = useMotionPresets();` sopra l'`if`, come prima riga.

### Spiega a parole tue — Perché l'Eyebrow usa `var(--gold-ink)` e non direttamente `var(--gold-text)`?

**Punti chiave**:

- l'oro che si legge dipende dal fondo: scuro sul chiaro, chiaro sullo scuro, nessun oro sulla salvia;
- con `--gold-ink` lo decide il contesto (`.on-dark`, `.on-sage`), non chi scrive la pagina;
- un errore di contrasto (oro sulla salvia, oro chiaro sul bianco) diventa impossibile per distrazione;
- la stessa variabile serve anche al bordo del focus dei pulsanti.

## Cosa hai imparato

- **Token**: un valore (colore, font, misura) scritto una volta in `tokens.css` e letto ovunque con `var(--nome)`.
- **Variabili di contesto**: una classe come `.on-sage` cambia il valore di una variabile per tutto ciò che contiene.
- **Font in self-hosting**: Fontsource mette i file in `node_modules`, Vite li copia nel sito; `font-display: swap`
  mostra subito il testo con il ripiego.
- **Variants di Framer Motion**: stati con un nome (`hidden`, `show`) condivisi in `src/lib/motion.ts`, con una
  versione ridotta per chi chiede meno movimento.
- **Unione discriminata**: `to` oppure `onClick`, mai tutti e due — TypeScript controlla prima che si apra il browser.
- **Livello ≠ misura**: la struttura dei titoli serve alle persone che non vedono la pagina; l'aspetto all'occhio.
- **Prova di controllo**: un test vale se, rompendo apposta il codice che protegge, diventa rosso.
