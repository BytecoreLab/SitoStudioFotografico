# Lezione — Il biglietto da visita di ogni pagina e la pagina 404

## In parole semplici

Ogni pagina del sito ora ha un nome nella scheda del browser, una frase che la riassume per Google e
un'anteprima con foto quando qualcuno la condivide su WhatsApp. È come l'etichetta su ogni scatola di un
trasloco: senza, sai che dentro c'è qualcosa, ma non che cosa. In più, chi sbaglia indirizzo non trova più una
pagina bianca ma un cartello gentile «Pagina non trovata» con due strade per ripartire.

## Prova a prevedere

In `index.html` c'è già un `<title>`. Una pagina React ne disegna un altro con `<title>Portfolio · …</title>`.
React 19 lo porta nella `<head>`. Quale titolo mostra la scheda del browser?

**Risposta**: quello di `index.html`. React 19 *aggiunge* il suo `<title>`, non sostituisce quello che trova, e il
browser usa il **primo** `<title>` della pagina. Per questo i tag scritti a mano in `index.html` hanno
`data-static-seo` e `main.tsx` li toglie appena l'app parte (Passo 2).

## Passo 1 — index.html: lingua, titolo, icone

**File**: `index.html` (già scritto)

```html
<html lang="it">
  <head>
    <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <title data-static-seo>Michele De Marco · Fotografo di matrimoni ed eventi in Campania</title>
    <meta data-static-seo name="description" content="Michele De Marco, fotografo di matrimoni, feste ed eventi in Campania. Emozioni da rivivere per sempre." />
    <meta data-static-seo property="og:image" content="/og-image.jpg" />
  </head>
```

**Riga per riga**

- `lang="it"` — dice a browser, lettori di schermo e Google che il testo è italiano: lo screen reader legge con la
  pronuncia giusta, il traduttore automatico non propone di «tradurre dall'inglese».
- `rel="icon" href="/favicon.ico"` — l'iconcina nella scheda. Un `.ico` contiene tre misure (16, 32, 48 px) e il
  browser sceglie la sua. La fa `scripts/genera-icone.py` ritagliando la fotocamera del logo.
- `rel="apple-touch-icon"` — l'icona quando si salva il sito sulla schermata di un iPhone.
- `<title data-static-seo>` — il titolo «di riserva». `data-static-seo` è un attributo inventato da noi: un
  segnalino per ritrovare questi tag e toglierli.
- `og:image` — l'immagine dell'anteprima quando si condivide il link. `og` sta per Open Graph, il formato che
  leggono WhatsApp, Facebook, LinkedIn.

**Perché**: WhatsApp e Facebook non eseguono JavaScript: vedono solo `index.html`. Questi tag sono quindi
l'anteprima di tutto il sito per loro.

## Passo 2 — Togliere i tag di riserva quando l'app parte

**File**: `src/lib/staticSeo.ts` (già scritto)

```ts
export function removeStaticSeoTags(doc: Document = document): number {
    const tags = doc.head.querySelectorAll('[data-static-seo]');
    tags.forEach(tag => tag.remove());
    return tags.length;
}
```

**Riga per riga**

- `doc: Document = document` — di solito lavora sulla pagina vera; nei test gli si può passare un documento finto.
- `querySelectorAll('[data-static-seo]')` — trova tutti gli elementi che hanno quel segnalino, come un CSS.
- `tag.remove()` — li stacca dalla pagina.
- `return tags.length` — restituisce quanti ne ha tolti: comodo per controllarlo nel test.

In `src/main.tsx` c'è una riga sola: `removeStaticSeoTags()`, prima di `createRoot`.

## Passo 3 — I testi in un solo file

**File**: `src/content/seo.ts` (già scritto)

```ts
export const pageMeta = {
    home: defaultMeta,
    projects: {
        title: 'Portfolio',
        description: 'I racconti di matrimoni, feste ed eventi fotografati da Michele De Marco: storie vere, scatto dopo scatto.',
    },
    // … studio, about, contact, party, login, admin, notFound
} satisfies Record<string, PageMeta>;

export function fullTitle(title: string): string {
    return title.includes(siteConfig.name) ? title : `${title}${TITLE_SEPARATOR}${siteConfig.name}`;
}
```

**Riga per riga**

- `pageMeta = { home: …, projects: … }` — un «quaderno» con titolo e descrizione di ogni pagina.
- `satisfies Record<string, PageMeta>` — TypeScript controlla che ogni voce abbia `title` e `description`, ma
  ricorda i nomi esatti delle chiavi: se scrivi `pageMeta.projets` (refuso) te lo segnala.
- `fullTitle('Portfolio')` → `'Portfolio · Michele De Marco'`. Se il titolo contiene già il nome (la Home), resta com'è.

**Perché**: come per gli altri testi in `src/content`, per cambiare come una pagina appare su Google si apre un
file solo. Il test `seo.test.ts` controlla anche le lunghezze (oltre, Google taglia con i puntini).

## Passo 4 — Il componente Seo

**File**: `src/components/Seo.tsx` (già scritto)

```tsx
export default function Seo(props: SeoProps) {
    return useInRouterContext()
        ? <SeoInRouter {...props} />
        : <SeoTags {...props} pathname={window.location.pathname} />;
}

function SeoInRouter(props: SeoProps) {
    const { pathname } = useLocation();
    return <SeoTags {...props} pathname={pathname} />;
}

function SeoTags({ title, description, image = DEFAULT_OG_IMAGE, noindex = false, pathname }: SeoProps & { pathname: string }) {
    const pageTitle = fullTitle(title);
    const origin = window.location.origin;
    const url = absoluteUrl(pathname, origin);
    const imageUrl = absoluteUrl(image, origin);

    return (
        <>
            <title>{pageTitle}</title>
            <meta name="description" content={description} />
            {noindex && <meta name="robots" content="noindex" />}
            <meta property="og:title" content={pageTitle} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={imageUrl} />
            {/* … og:description, og:locale, og:site_name, twitter:card, link canonical */}
        </>
    );
}
```

**Riga per riga**

- `useInRouterContext()` — risponde «sono dentro un Router?». Nel sito sì; in un test che monta una pagina da
  sola, no. `useLocation()` fuori da un Router lancia un errore: per questo c'è il bivio.
- `SeoInRouter` — un componente a parte solo per chiamare `useLocation`. Gli hook non si chiamano dentro un `if`:
  separarli in due componenti è il modo pulito per scegliere.
- `image = DEFAULT_OG_IMAGE` — se la pagina non passa una foto, si usa `/og-image.jpg`.
- `absoluteUrl(pathname, origin)` — da `/contatti` a `https://sito/contatti`: Open Graph vuole indirizzi completi.
- `<title>{pageTitle}</title>` — in React 19 si scrive così, dentro la pagina: React lo sposta nella `<head>`
  e lo toglie quando la pagina si smonta. Niente librerie esterne.
- `{noindex && <meta name="robots" content="noindex" />}` — solo per login, admin e 404: «Google, non mostrarmi».

Nelle pagine si usa con una riga: `<Seo {...pageMeta.projects} />`. Le `...` (spread) prendono `title` e
`description` dall'oggetto e li passano come props.

## Passo 5 — La pagina 404

**File**: `src/pages/NotFound.tsx` (già scritto)

```tsx
export default function NotFound({ title, message = DEFAULT_MESSAGE }: NotFoundProps) {
    const presets = useMotionPresets();
    return (
        <motion.section className="not-found" aria-labelledby="not-found-title"
            variants={presets.group} initial="hidden" animate="show">
            <Seo title={title ?? pageMeta.notFound.title} description={pageMeta.notFound.description} noindex />
            <motion.div variants={presets.fadeUp}>
                <Eyebrow className="not-found__eyebrow">Errore 404</Eyebrow>
            </motion.div>
            <motion.div variants={presets.fadeUp}>
                <DisplayHeading level={1} size="hero" align="center" id="not-found-title">
                    {title ?? <>Pagina <em>non trovata</em></>}
                </DisplayHeading>
            </motion.div>
            <motion.span className="not-found__line" variants={presets.lineGrow} aria-hidden="true" />
            <motion.p className="not-found__message" variants={presets.fadeUp}>{message}</motion.p>
            <motion.nav className="not-found__actions" aria-label="Da dove ripartire" variants={presets.fadeUp}>
                <OutlineButton to="/">Torna alla Home</OutlineButton>
                <OutlineButton to="/progetti">Guarda il Portfolio</OutlineButton>
            </motion.nav>
        </motion.section>
    );
}
```

**Riga per riga**

- `{ title, message = DEFAULT_MESSAGE }` — tutte e due facoltative: senza props è la 404 generica.
- `useMotionPresets()` — le animazioni del design system; se il telefono chiede «riduci animazioni», arrivano
  le versioni tranquille da sole.
- `variants={presets.group}` sul contenitore e `presets.fadeUp` sui figli — i figli compaiono uno dopo l'altro.
- `title ?? <>Pagina <em>non trovata</em></>` — `??` vuol dire «se `title` manca». `<em>` rende le parole più piene
  (regola dei titoli misti, ADR-001).
- `aria-hidden="true"` sulla lineetta — è decorazione: lo screen reader la salta.
- `<motion.nav aria-label="Da dove ripartire">` — i due pulsanti sono una piccola navigazione, con un nome.

## Passo 6 — Dove compare la 404

**File**: `src/App.tsx`, `src/pages/CategoryView.tsx` (già scritto)

```tsx
// App.tsx, ultima route
<Route path="*" element={<NotFound />} />

// CategoryView.tsx, dopo gli hook
if (!category) {
    return <NotFound title="Categoria non trovata" message="Questa raccolta non esiste. …" />;
}
```

**Riga per riga**

- `path="*"` — «qualunque indirizzo»: React Router sceglie sempre la route più precisa, quindi `*` vince solo
  quando nessun'altra corrisponde.
- `if (!category)` **dopo** gli hook — React vuole che gli hook (`useState`, `useEffect`) siano chiamati sempre,
  nello stesso ordine. Un `return` prima di loro, a volte sì e a volte no, rompe questa regola.
- In `SingleProject.tsx` lo stesso: un id che non esiste mostra `<NotFound title="Progetto non trovato" … />`.

## Mettiti alla prova

### Quiz — Perché i tag di `index.html` vengono tolti all'avvio?

- [ ] Perché pesano troppo
- [x] Perché React 19 aggiunge un secondo `<title>` e il browser mostrerebbe il primo, quello vecchio
- [ ] Perché Google non legge `index.html`

**Spiegazione**: React 19 non sostituisce un `<title>` già presente; ne aggiunge uno. Con due titoli il
browser usa il primo, e ogni pagina si chiamerebbe come la Home.

### Completa — la riga di Seo nella pagina Chi Sono

```tsx
<Seo {___} />
```

**Soluzione**: `...pageMeta.about`

**Spiegazione**: lo spread passa `title` e `description` presi da `src/content/seo.ts`.

### Trova l'errore — una 404 per categoria

```tsx
export default function CategoryView() {
    const category = categoryBySlug(useParams().slug);
    if (!category) return <NotFound title="Categoria non trovata" />;
    const [result, setResult] = useState(null);
    useEffect(() => { /* carica i progetti */ }, [category]);
```

**Soluzione**: riga 3

**Spiegazione**: il `return` arriva prima di `useState` e `useEffect`: con uno slug sbagliato gli hook non
vengono chiamati, con uno giusto sì. React se ne accorge e va in errore («Rendered more hooks than during the
previous render»). Correzione: spostare il `return` della 404 dopo tutti gli hook, come in `CategoryView.tsx`.

### Spiega a parole tue — Perché le anteprime di WhatsApp mostrano sempre la Home, anche se condivido /contatti?

**Punti chiave**:

- WhatsApp legge solo l'HTML che il server manda, senza eseguire JavaScript
- Il server manda sempre lo stesso `index.html` (è una single page app): titolo e foto della Home
- I tag per pagina li mette React, cioè JavaScript, che WhatsApp non esegue
- Si risolve con prerendering o SSR, fuori da questa task (da valutare in un ADR)

## Cosa hai imparato

- **Tag nativi di React 19**: `<title>` e `<meta>` scritti dentro un componente finiscono da soli nella `<head>`.
- **lang="it"**: una parola in `index.html` che cambia come leggono la pagina screen reader, traduttori e Google.
- **Open Graph**: i tag `og:` decidono titolo, testo e foto dell'anteprima di un link condiviso.
- **Route `*`**: l'ultima rete di sicurezza del router, per ogni indirizzo che nessun'altra route riconosce.
- **Hook prima dei return**: un `return` anticipato va messo dopo tutti gli hook del componente.
