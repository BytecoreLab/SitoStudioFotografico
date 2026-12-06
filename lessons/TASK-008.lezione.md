# Lezione — Un footer che si scrive da solo: link, foto e campi che compaiono solo se ci sono

> Lezione di ripasso di [TASK-008](../tasks/TASK-008.md). Il codice è **già scritto**: qui lo ripercorri
> nell'ordine in cui conviene leggerlo. Esito completo in [TASK-008.esito.md](../tasks/TASK-008.esito.md).

## In parole semplici

Il footer è la parte in fondo a ogni pagina. Fuori dalla Home è l'**unico modo** per andare da una pagina all'altra,
quindi deve contenere i link a tutte. Invece di scrivere i link a mano, il footer li **legge da un elenco** comune
(`navLinks`), lo stesso dell'header: aggiungi una pagina all'elenco e compare in tutti e due. Allo stesso modo legge i
dati dello studio (`siteConfig`): la Partita IVA o Instagram compaiono **solo se qualcuno li ha scritti**. È come la
targhetta sul citofono: si stampa con i nomi che ci sono, non con dei nomi inventati in attesa di quelli veri.

## Prova a prevedere

In `src/content/site.ts` oggi c'è `instagramUrl: undefined`. Se domani qualcuno scrive per errore
`instagramUrl: '   '` (solo spazi), **il footer mostra il link «Seguimi su Instagram»?**

**Risposta**: **no**. Il footer non controlla il campo da solo: chiede a `socialLinks(siteConfig)` l'elenco dei social,
e quella funzione usa `isFilled`, che considera vuoti sia `undefined` sia `''` sia un testo fatto di soli spazi.
Un link che porta a `'   '` sarebbe un link rotto: meglio non mostrarlo. C'è anche un test che lo prova.

## Passo 1 — I dati arrivano da fuori

**File**: `src/components/Footer.tsx` (già scritto) — l'inizio

```tsx
import { NavLink as RouterNavLink, Link } from 'react-router-dom';
import { navLinks, CONTACT_PATH } from '../content/navigation';
import { siteConfig, socialLinks, type SocialLink } from '../content/site';
import { OutlineButton } from './ui';
import foto1 from '../assets/web/footer-1-sposa-pizzo.jpg';
// … foto2 … foto6
import '../styles/footer.css';

const photos = [
    { src: foto1, alt: 'La sposa in abito di pizzo guarda fuori dalla finestra' },
    // … altre cinque
];

const legalLinks = [
    { label: 'Cookie', path: '/cookie-policy' },
    { label: 'Privacy', path: '/privacy' },
];
```

**Riga per riga**

- `NavLink as RouterNavLink` — React Router ha un componente `NavLink`: un link che **sa se sei già su quella pagina**.
  Lo rinominiamo `RouterNavLink` perché in `navigation.ts` esiste già un *tipo* chiamato `NavLink`: due cose diverse
  con lo stesso nome confondono.
- `import { navLinks, CONTACT_PATH } from '../content/navigation'` — l'elenco delle pagine e l'indirizzo di Contatti.
  Non li riscriviamo qui: l'elenco è uno solo, per header e footer.
- `import { siteConfig, socialLinks, … } from '../content/site'` — i dati dello studio e la funzione che restituisce
  solo i social compilati.
- `import foto1 from '../assets/web/…jpg'` — importare un'immagine in Vite dà il suo **indirizzo** finale. Vite la
  copia nella build con un nome unico: se la foto cambia, il browser non ne usa una vecchia dalla cache.
- `const photos = [ { src, alt } ]` — ogni foto con il suo **testo alternativo**, preso da `docs/ASSETS.md`. Chi usa
  uno screen reader sente la descrizione al posto dell'immagine.
- `const legalLinks` — le due pagine legali. Stanno qui e non in `navigation.ts` perché servono solo al footer.
- Sta **fuori** dalla funzione `Footer`: sono dati fissi, non serve ricrearli a ogni disegno del componente.

**Perché**: il footer non *possiede* nessun dato, li *legge*. Così quando Michele dà la P.IVA si cambia `site.ts`, non il
footer; quando nasce una pagina si cambia `navigation.ts`.

## Passo 2 — Le colonne di sinistra: link, pulsante, social

**File**: `src/components/Footer.tsx` (già scritto) — dentro `Footer()`

```tsx
const socials = socialLinks(siteConfig);
const instagram = socials.find(link => link.id === 'instagram');

<nav className="site-footer__nav" aria-label="Pagine del sito">
    <ul className="site-footer__links">
        {navLinks.map(link => (
            <li key={link.path}>
                <RouterNavLink to={link.path} end className="site-footer__link">
                    {link.label}
                </RouterNavLink>
            </li>
        ))}
    </ul>
</nav>

<div className="site-footer__actions">
    <OutlineButton to={CONTACT_PATH} tone="light">
        Scrivimi
    </OutlineButton>
    <SocialIcons links={socials} className="site-footer__social" />
</div>
```

**Riga per riga**

- `socialLinks(siteConfig)` — un elenco con **solo** i social compilati. Oggi è vuoto.
- `socials.find(link => link.id === 'instagram')` — cerca Instagram nell'elenco; se non c'è, `instagram` vale
  `undefined`. Ci serve dopo, per il link sotto le foto.
- `<nav aria-label="Pagine del sito">` — `nav` dice «questo è un menu»; l'etichetta lo distingue dall'altro `nav` del
  footer («Note legali»). Uno screen reader li elenca per nome.
- `navLinks.map(link => …)` — per ogni pagina dell'elenco, un `<li>` con il suo link. `key={link.path}`: React usa la
  chiave per riconoscere ogni voce; l'indirizzo è unico, quindi va bene.
- `<RouterNavLink to={link.path} end>` — sulla pagina in cui sei aggiunge da solo `aria-current="page"`. Senza `end`,
  il link `/` risulterebbe «attivo» in **ogni** pagina, perché tutti gli indirizzi cominciano con `/`.
- `<OutlineButton to={CONTACT_PATH} tone="light">` — il pulsante a contorno del design system, versione chiara per lo
  sfondo scuro. Con `to` diventa un link.
- `<div className="site-footer__actions">` — pulsante e icone **sulla stessa riga**: una riga in meno di altezza.
- `<SocialIcons links={socials} … />` — un componente **condiviso** con l'header (l'ha scritto TASK-007): riceve
  l'elenco dei social e disegna un'icona-link per ciascuno. Se l'elenco è vuoto restituisce `null`, cioè **niente**:
  nessun `<ul>` vuoto nella pagina. Ogni link si apre in un'altra scheda (`target="_blank"`, con
  `rel="noopener noreferrer"` perché la scheda nuova non possa comandare la nostra) e ha un'etichetta
  «Instagram (si apre in una nuova scheda)», perché l'icona da sola è un disegno senza nome.
- `className="site-footer__social"` — il footer non riscrive le icone: aggiunge solo una sua classe per colore e margine.

## Passo 3 — La griglia di foto e il link a Instagram

**File**: `src/components/Footer.tsx` (già scritto)

```tsx
<ul className="site-footer__grid" aria-label="Foto dello studio">
    {photos.map(photo => (
        <li key={photo.src} className="site-footer__photo">
            <img src={photo.src} alt={photo.alt} width={400} height={600} loading="lazy" decoding="async" />
        </li>
    ))}
</ul>
{instagram && (
    <a href={instagram.href} target="_blank" rel="noopener noreferrer" className="site-footer__instagram">
        Seguimi su Instagram
        <span className="site-footer__sr-only"> (si apre in una nuova scheda)</span>
    </a>
)}
```

**Riga per riga**

- `loading="lazy"` — il browser scarica le foto **solo quando ti avvicini** al footer. Chi non scorre fino in fondo non
  le scarica mai.
- `width={400} height={600}` — le misure vere della copia. Il browser riserva lo spazio giusto prima che la foto
  arrivi: la pagina non «salta» quando compare.
- `decoding="async"` — la foto si decodifica senza fermare il resto della pagina.
- `{instagram && ( … )}` — il link compare solo se Instagram c'è. Le foto invece restano sempre: sono foto dello
  studio, belle anche senza il profilo.
- `site-footer__sr-only` — un testo **invisibile a schermo** ma letto dagli screen reader: avvisa che il link apre una
  scheda nuova senza appesantire la scritta.

**Perché**: il riferimento mostra le ultime foto di Instagram. Leggerle davvero richiederebbe l'API di Instagram
(chiavi, permessi, scadenze): la task la esclude. Sei foto locali più un link al profilo danno lo stesso effetto.

## Passo 4 — La barra in fondo e la P.IVA facoltativa

**File**: `src/components/Footer.tsx` (già scritto)

```tsx
function isFilled(value: string | undefined): value is string {
    return value !== undefined && value.trim() !== '';
}

<p>
    &copy; {year} {siteConfig.name}. Tutti i diritti riservati.
    {isFilled(siteConfig.vatNumber) && <span className="site-footer__vat"> P.IVA {siteConfig.vatNumber}</span>}
</p>
```

**Riga per riga**

- `value is string` — dice a TypeScript: «se la funzione risponde `true`, da lì in poi `value` è sicuramente un testo».
- `value.trim() !== ''` — `trim()` toglie gli spazi all'inizio e alla fine: `'   '` diventa `''`, quindi vuoto.
- `{year}` — `new Date().getFullYear()`: l'anno si aggiorna da solo, nessuno deve ricordarsi di cambiarlo a gennaio.
- `{isFilled(…) && <span>…}` — la P.IVA compare solo se c'è; con il campo vuoto non resta nemmeno la scritta «P.IVA».

## Passo 5 — Lo stile: token, due colonne che diventano una, e un footer basso

**File**: `src/styles/footer.css` (già scritto) — le parti che contano

```css
.site-footer {
    margin-top: 4rem;
    background-color: var(--bg-dark);
    color: var(--text-on-dark);
}

.site-footer__main {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
    max-width: var(--container);
    margin-inline: auto;
    padding: 2rem var(--gutter);
}

@media (min-width: 900px) {
    .site-footer__main {
        grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
        align-items: end;
    }
}

.site-footer__links {
    display: flex;
    flex-wrap: wrap;
    column-gap: 1.25rem;
}

.site-footer__link {
    min-height: 36px;
}

.site-footer__grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 0.375rem;
}

.site-footer__photo {
    aspect-ratio: 2 / 3;
    overflow: hidden;
}

.site-footer__bar {
    background-color: var(--bg-darkest);
}
```

**Riga per riga**

- `var(--bg-dark)`, `var(--bg-darkest)` — colori dai **token** (`tokens.css`): nessun codice di colore scritto qui.
  La barra in fondo è un gradino più scura del corpo, come nel riferimento.
- `grid-template-columns: minmax(0, 1fr)` — sul telefono una colonna sola. `minmax(0, …)` permette alla colonna di
  restringersi sotto la larghezza del suo contenuto: senza, un testo lungo potrebbe far sbordare la pagina.
- `@media (min-width: 900px)` — da 900 px in su, due colonne: link a sinistra, foto a destra. Si parte dal telefono e
  si aggiunge per gli schermi grandi. `align-items: end` appoggia le foto in basso, alla stessa altezza del pulsante.
- `display: flex; flex-wrap: wrap` — i link stanno **in riga** e vanno a capo da soli quando lo spazio finisce: sette
  link in colonna occupavano più di 300 px di altezza, in riga ne occupano due o tre righe.
- `min-height: 36px` — abbastanza per il dito (il minimo delle linee guida WCAG è 24 px) senza allungare il footer.
- `repeat(6, minmax(0, 1fr))` — sei colonne uguali: le sei foto stanno **in fila**, una riga sola.
- `aspect-ratio: 2 / 3` — ogni riquadro è verticale come le foto; `object-fit: cover` (nel file) le adatta senza
  deformarle.

**Revisione**: la prima versione era alta 817 px su desktop (link in colonna, foto 3×2, spaziature grandi). L'operatore
l'ha voluta alta al massimo la metà: ora è 323 px. Quasi tutto lo spazio si recupera **mettendo le cose in riga**
invece che una sotto l'altra, non rimpicciolendo il testo.

**Perché**: prima il footer aveva tutto in `style={{ … }}`, cioè nel componente. Gli stili in linea non possono
avere `:hover`, `:focus-visible` né `@media`, cioè proprio quello che serve per il passaggio del mouse, la tastiera e
il telefono. Spostarli in un `.css` li rende possibili.

## Passo 6 — I test

**File**: `src/components/Footer.test.tsx` (già scritto) — due test chiave

```tsx
const originalConfig = { ...siteConfig };

afterEach(() => {
    Object.assign(siteConfig, originalConfig);
});

it('senza P.IVA e senza Instagram non li mostra', () => {
    siteConfig.vatNumber = undefined;
    siteConfig.instagramUrl = '   ';
    renderWithRouter(<Footer />);
    expect(screen.queryByText(/P\.IVA/)).not.toBeInTheDocument();
});

it('con P.IVA e Instagram li mostra (il test sopra non passa per caso)', () => {
    siteConfig.vatNumber = '01234567890';
    siteConfig.instagramUrl = 'https://www.instagram.com/profilo.di.prova/';
    renderWithRouter(<Footer />);
    expect(screen.getByText(/P\.IVA 01234567890/)).toBeInTheDocument();
});

it('non usa stili in linea', () => {
    const { container } = renderWithRouter(<Footer />);
    expect(container.querySelectorAll('[style]')).toHaveLength(0);
});
```

**Riga per riga**

- `{ ...siteConfig }` — una **copia** dei dati com'erano all'inizio.
- `afterEach(() => Object.assign(siteConfig, originalConfig))` — dopo ogni test rimette i dati veri: un test che
  scrive la P.IVA non deve «sporcare» quello dopo.
- `queryByText` vs `getByText` — `query…` restituisce `null` se non trova niente (perfetto per dire «non c'è»);
  `get…` invece fa fallire il test se non trova.
- Il **secondo test** è il controllo del primo: se il footer non mostrasse *mai* la P.IVA (per un errore), il primo
  test passerebbe lo stesso. Il secondo lo scoprirebbe.
- `querySelectorAll('[style]')` — cerca qualunque elemento con l'attributo `style`: è il criterio «nessuno stile in
  linea» trasformato in un controllo automatico.

## Mettiti alla prova

### Quiz — Perché il link «Home» del footer ha la proprietà `end`?

- [ ] Perché la Home è l'ultima voce dell'elenco
- [x] Perché senza `end` il link `/` risulterebbe attivo in tutte le pagine, dato che ogni indirizzo comincia con `/`
- [ ] Perché `end` fa aprire la Home in una nuova scheda

**Spiegazione**: `NavLink` considera attivo un link quando l'indirizzo della pagina *comincia* con il suo `to`. Con
`end` deve essere **uguale**: `/about` non è più «dentro» `/`.

### Completa — mostra Facebook solo se c'è

```tsx
const facebook = socials.find(link => link.id === 'facebook');

{___ && (
    <a href={facebook.href} target="_blank" rel="noopener noreferrer">Facebook</a>
)}
```

**Soluzione**: `facebook`

**Spiegazione**: se `find` non trova Facebook, `facebook` vale `undefined` e `undefined && …` non disegna niente. Se lo
trova, l'oggetto è «vero» e React disegna il link.

### Trova l'errore — la griglia non è accessibile

```tsx
{photos.map(photo => (
    <li key={photo.src}>
        <img src={photo.src} loading="lazy" width={400} height={600} />
    </li>
))}
```

**Soluzione**: riga 3

**Spiegazione**: all'`<img>` manca `alt`. Uno screen reader leggerebbe il nome del file o niente, e il test
«le foto della griglia hanno testo alternativo» diventerebbe rosso. Correzione: aggiungere `alt={photo.alt}`.

### Spiega a parole tue — Perché il footer non ha props e legge `navLinks` e `siteConfig` da solo?

**Punti chiave**:

- il footer è uguale in tutte le pagine: non c'è niente che una pagina debba passargli;
- i dati stanno in un posto solo: cambiare una pagina o la P.IVA vuol dire cambiare un file, non cercare tutti i
  punti in cui compaiono;
- header e footer leggono lo stesso `navLinks`, quindi non possono avere elenchi diversi.

## Cosa hai imparato

- **Dati fuori dal componente**: il componente legge l'elenco e i dati, non li riscrive; si cambia un file solo.
- **Disegno condizionale**: `{condizione && <Elemento />}` disegna l'elemento solo se la condizione è vera.
- **`NavLink` e `aria-current`**: il link sa se sei su quella pagina; `end` evita che `/` sia sempre attivo.
- **`loading="lazy"` con `width` e `height`**: foto scaricate solo quando servono, senza far saltare la pagina.
- **CSS invece di `style={{}}`**: solo in un file CSS si possono usare `:hover`, `:focus-visible` e `@media`.
- **Un test che controlla l'altro**: per provare che qualcosa *non* compare, prova anche che *compare* quando deve.
