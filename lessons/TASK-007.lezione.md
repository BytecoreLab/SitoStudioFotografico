# Lezione — Un header che cambia stato: elenco unico delle pagine, barra fissa e menu a tutta pagina

> Lezione di ripasso di [TASK-007](../tasks/TASK-007.md). Il codice è **già scritto**: qui lo ripercorri
> nell'ordine in cui conviene leggerlo. Esito completo in [TASK-007.esito.md](../tasks/TASK-007.esito.md),
> decisioni in [ADR-002](../docs/adr/ADR-002-navigazione.md).

## In parole semplici

L'header è la striscia in alto con il logo e i link. In Home ora si comporta come quello del sito di riferimento:
sopra la grande foto iniziale è **trasparente** (si vede la foto), e appena la foto è passata diventa una **barra
chiara** che resta ferma in alto. Sul telefono i link non ci stanno: un'icona apre un **menu che copre tutto lo
schermo**, con le pagine scritte grandi e un pulsante «Chiudi». È come la tendina di un negozio: di giorno è alzata
e si vede la vetrina, quando serve si abbassa e copre tutto, e c'è sempre una maniglia per rialzarla. Nelle altre
pagine invece c'è solo il logo, per scelta dell'operatore.

## Prova a prevedere

Per sapere quando la foto iniziale è passata si potrebbe ascoltare lo scroll e chiedere ogni volta
«`window.scrollY` è più grande dell'altezza dello schermo?». Noi invece mettiamo nella pagina un **elemento
invisibile alto quanto la prima schermata** e chiediamo al browser di avvisarci quando esce dallo schermo.
**Quante volte viene chiamato il nostro codice se scorri piano dalla cima fino in fondo alla Home?**

**Risposta**: **due volte** in tutto: una all'inizio (il browser dice subito «si vede») e una quando l'elemento esce
dallo schermo («non si vede più»). Con l'ascolto dello scroll il codice girerebbe decine di volte al secondo, per
tutta la durata dello scroll, anche quando non cambia niente. L'`IntersectionObserver` avvisa solo quando una soglia
viene superata.

## Passo 1 — Un solo elenco di pagine

**File**: `src/content/navigation.ts` (già scritto)

```ts
export interface NavLink {
    label: string;
    path: string;
}

export const navLinks: readonly NavLink[] = [
    { label: 'Home', path: '/' },
    { label: 'Portfolio', path: '/progetti' },
    { label: 'Lo Studio', path: '/studio' },
    { label: 'Chi Sono', path: '/about' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Party Corner', path: '/party' },
    { label: 'Contatti', path: '/contatti' },
];

export const CONTACT_PATH = '/contatti';
```

**Riga per riga**

- `export interface NavLink { label; path }` — la **forma** di una voce: il testo che si legge e l'indirizzo. È il
  «contratto» fra questo file e chi lo usa (header e footer): se qualcuno scrive `name` invece di `label`,
  TypeScript lo segnala subito.
- `readonly NavLink[]` — l'elenco si può leggere ma non modificare da fuori: nessun componente può aggiungere o
  togliere una voce per sbaglio.
- l'ordine delle voci — è l'ordine in cui compaiono nei menu.
- `CONTACT_PATH` — l'indirizzo di Contatti scritto una volta: l'header lo usa per farne un pulsante invece di un link.

**Perché**: prima la Navbar aveva il suo elenco (senza FAQ) e il footer un altro di tre voci. Due elenchi finiscono
sempre per essere diversi. Fuori dalla Home si naviga **solo** dal footer: una pagina dimenticata in un elenco
diventa irraggiungibile. Con un solo file, la si aggiunge una volta e compare ovunque.

## Passo 2 — L'header guarda se la prima schermata è passata

**File**: `src/components/Navbar.tsx` (già scritto)

```tsx
const [pastHero, setPastHero] = useState(false);
const sentinelRef = useRef<HTMLDivElement>(null);

const isHome = location.pathname === '/';
const solid = isHome && pastHero;
const onDark = !solid && !onLight;

useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!isHome || !sentinel) return;
    const observer = new IntersectionObserver(entries => {
        const latest = entries[entries.length - 1];
        if (latest) setPastHero(!latest.isIntersecting);
    });
    observer.observe(sentinel);
    return () => {
        observer.disconnect();
        setPastHero(false);
    };
}, [isHome]);

// ...nel JSX, fuori dall'header:
{isHome && <div ref={sentinelRef} className="site-header__sentinel" aria-hidden="true" />}
```

E in `src/styles/navbar.css`:

```css
.site-header__sentinel {
    position: absolute;
    top: 0;
    left: 0;
    width: 1px;
    height: calc(100svh - var(--header-h));
    pointer-events: none;
}
```

**Riga per riga**

- `useState(false)` per `pastHero` — all'inizio siamo in cima: la prima schermata non è passata.
- `useRef` per il sentinel — un «aggancio» all'elemento vero nella pagina, per poterlo dare all'osservatore.
- `const solid = isHome && pastHero` — la barra chiara solo in Home **e** dopo la hero. Non è uno stato a sé: si
  **calcola** dagli altri due, così non può mai essere sbagliato rispetto a loro.
- `const onDark = !solid && !onLight` — testo bianco solo se la barra è trasparente e sotto c'è una zona scura.
- `new IntersectionObserver(entries => …)` — il browser chiama questa funzione quando il sentinel entra o esce
  dallo schermo.
- `entries[entries.length - 1]` — se arrivano più notizie insieme, conta l'ultima.
- `setPastHero(!latest.isIntersecting)` — «non si vede più» vuol dire «la prima schermata è passata».
- `return () => { observer.disconnect(); setPastHero(false); }` — la pulizia: quando si lascia la Home l'osservatore
  si spegne e lo stato torna «in cima», così rientrando in Home la barra riparte trasparente.
- `[isHome]` — l'effetto riparte solo quando si entra o si esce dalla Home, non a ogni render.
- il `<div>` **fuori** dall'header — l'header è `position: fixed`: un figlio dell'header resterebbe fermo con lui e non
  uscirebbe mai dallo schermo. Il sentinel invece deve scorrere con la pagina.
- `height: calc(100svh - var(--header-h))` — alto quanto lo schermo meno l'header: la barra diventa chiara proprio
  quando il bordo basso della foto arriva sotto l'header.

**Perché**: niente calcoli a ogni scroll (vedi la previsione), e la soglia sta nel CSS, dove si legge.

## Passo 3 — Il colore lo decide una classe di contesto

**File**: `src/styles/navbar.css` (già scritto)

```css
.site-header {
    color: var(--text-primary);
    background-color: transparent;
    transition:
        background-color 0.45s var(--ease-out),
        border-color 0.45s var(--ease-out),
        color 0.35s ease;
}

.site-header.on-dark {
    color: var(--text-on-dark);
}

.site-header.is-solid {
    background-color: var(--bg-primary);
    border-bottom-color: rgba(43, 42, 39, 0.08);
}

.menu-toggle span {
    background-color: currentColor;
}
```

**Riga per riga**

- `color: var(--text-primary)` — di base l'header è «inchiostro scuro», come ogni zona chiara del sito.
- `transition: background-color … color …` — si animano solo le proprietà che cambiano davvero, mai `all`: il
  passaggio da trasparente a chiaro dura meno di mezzo secondo e non fa saltare nient'altro.
- `.site-header.on-dark` — `.on-dark` è la classe di contesto di `tokens.css`: oltre al bianco cambia `--gold-ink`
  nell'oro chiaro. Il colore va ripetuto qui perché `navbar.css` arriva dopo `tokens.css` e la regola
  `.site-header` lo riporterebbe all'antracite.
- `.site-header.is-solid` — la barra chiara, con un filo quasi invisibile in basso per staccarla dalla pagina.
- `background-color: currentColor` — le due linee dell'icona del menu prendono **il colore del testo**: bianche sulla
  foto, antracite sulla barra, senza una regola per ciascun caso.

**Perché**: il componente non sceglie colori, dichiara solo **dove si trova** (`on-dark`, `is-solid`). Il pulsante
Contatti segue la stessa idea: `tone={onDark ? 'light' : 'dark'}`.

## Passo 4 — I link e la pagina corrente

**File**: `src/components/Navbar.tsx` (già scritto)

```tsx
const textLinks = navLinks.filter(link => link.path !== CONTACT_PATH);

{textLinks.map(link => (
    <li key={link.path}>
        <NavLink to={link.path} end={link.path === '/'} className="site-nav__link">
            {link.label}
        </NavLink>
    </li>
))}

<OutlineButton to={CONTACT_PATH} tone={onDark ? 'light' : 'dark'} className="site-nav__contact">
    Contatti
</OutlineButton>
```

**Riga per riga**

- `filter(link => link.path !== CONTACT_PATH)` — tutte le pagine tranne Contatti, che diventa il pulsante.
- `<NavLink>` — il link di React Router che sa se è la pagina corrente: in quel caso aggiunge da solo
  `aria-current="page"`. Lo screen reader legge «pagina corrente», il CSS lo usa per la linea d'oro.
- `end={link.path === '/'}` — senza `end`, «Home» (`/`) risulterebbe corrente su **ogni** indirizzo, perché tutti
  iniziano con `/`. Con `end` conta solo l'indirizzo esatto.
- `key={link.path}` — React riconosce ogni voce dal suo indirizzo, che è unico (lo controlla `navigation.test.ts`).
- `<OutlineButton to={CONTACT_PATH}>` — il pulsante a contorno del design system: con `to` è un link vero.

E nel CSS, la linea sotto:

```css
.site-nav__link::after {
    background-color: var(--gold-ink);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.35s var(--ease-out);
}

.site-nav__link[aria-current='page']::after {
    transform: scaleX(1);
}
```

- `scaleX(0)` → `scaleX(1)` — la linea c'è sempre, ma schiacciata a zero; si «allunga» da sinistra. Animare
  `transform` costa poco al browser, animare `width` no.
- `[aria-current='page']` — lo stile si aggancia allo stesso attributo che legge lo screen reader: una sola verità.

## Passo 5 — Il menu a tutta pagina: focus, Esc e scroll

**File**: `src/components/SiteMenu.tsx` (già scritto)

```tsx
useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
            event.preventDefault();
            onClose();
            return;
        }
        const panelEl = panelRef.current;
        if (event.key !== 'Tab' || !panelEl) return;

        const items = Array.from(panelEl.querySelectorAll<HTMLElement>(FOCUSABLE));
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        const outside = !panelEl.contains(active);

        if (event.shiftKey && (active === first || outside)) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && (active === last || outside)) {
            event.preventDefault();
            first.focus();
        }
    };
    document.addEventListener('keydown', onKeyDown);

    const returnTarget = returnFocusRef.current;

    return () => {
        document.removeEventListener('keydown', onKeyDown);
        document.body.style.overflow = previousOverflow;
        if (returnTarget?.isConnected) returnTarget.focus();
    };
}, [open, onClose, returnFocusRef]);
```

**Riga per riga**

- `if (!open) return;` — a menu chiuso l'effetto non fa niente.
- `closeRef.current?.focus()` — appena aperto, il focus va su «Chiudi»: chi usa la tastiera sa subito come uscire.
- `previousOverflow` e `overflow = 'hidden'` — si ricorda com'era lo scroll e lo blocca: la pagina sotto non scorre
  mentre il menu la copre.
- `event.key === 'Escape'` → `onClose()` — Esc chiude, come ogni finestra di dialogo.
- `querySelectorAll(FOCUSABLE)` — tutti gli elementi del menu raggiungibili con Tab (link e pulsanti).
- `first`, `last` — il primo e l'ultimo di questi.
- `shiftKey && active === first` → `last.focus()` — da primo, Maiusc+Tab salta all'ultimo invece di uscire.
- `!shiftKey && active === last` → `first.focus()` — dall'ultimo, Tab torna al primo. Insieme fanno il **focus trap**:
  il focus gira in tondo dentro il menu e non finisce mai sulla pagina nascosta sotto.
- `outside` — se per qualche motivo il focus fosse fuori, il primo Tab lo riporta dentro.
- `const returnTarget = returnFocusRef.current` — l'icona del menu, letta **adesso**: nella pulizia il ref potrebbe
  già puntare altrove.
- il `return () => {…}` — alla chiusura: smette di ascoltare la tastiera, rimette lo scroll com'era e riporta il focus
  sull'icona (`isConnected`: solo se è ancora nella pagina; dopo un cambio di pagina non c'è più).
- `[open, onClose, returnFocusRef]` — per questo in Navbar `closeMenu` è avvolta in `useCallback`: se cambiasse a
  ogni render, l'effetto ripartirebbe di continuo e il focus tornerebbe su «Chiudi» a ogni tasto.

E più sotto:

```tsx
return createPortal(
    <AnimatePresence>
        {open && (
            <motion.div ref={panelRef} id="site-menu" className="site-menu" role="dialog" aria-modal="true" aria-label="Menu" …>
```

- `createPortal(…, document.body)` — il menu viene disegnato in fondo al `<body>`, non dentro l'header. L'header ha
  un'animazione con `transform`, e un elemento `position: fixed` dentro un genitore con `transform` si posiziona
  rispetto al genitore, non allo schermo: il menu non coprirebbe tutta la pagina.
- `<AnimatePresence>` — lascia finire l'animazione di uscita prima di togliere il menu dalla pagina.
- `role="dialog" aria-modal="true" aria-label="Menu"` — per lo screen reader è una finestra di dialogo chiamata
  «Menu», e il resto della pagina è momentaneamente fuori gioco.

**Perché**: un menu che copre lo schermo è una finestra. Le finestre hanno tre regole (focus dentro, Esc per
uscire, pagina sotto ferma) e una cortesia (il focus torna dove eri).

## Passo 6 — Fuori dalla Home, solo il logo

**File**: `src/components/Navbar.tsx` e `src/styles/navbar.css` (già scritti)

```tsx
className={cx('site-header', isHome ? 'is-home' : 'is-minimal', solid && 'is-solid', onDark && 'on-dark')}

{isHome && (
    <nav className="site-nav" aria-label="Menu principale">…</nav>
)}
```

```css
.site-header.is-minimal {
    position: absolute;
    pointer-events: none;
}

.site-header.is-minimal .site-logo {
    pointer-events: auto;
}
```

**Riga per riga**

- `isHome ? 'is-home' : 'is-minimal'` — la classe dice in che modalità è l'header.
- `{isHome && (<nav>…)}` — fuori dalla Home la navigazione **non esiste** nella pagina (non è solo nascosta): il test
  lo controlla cercando che non ci sia nessun elemento `navigation`.
- `position: absolute` — fuori dalla Home il logo sta in cima alla pagina e scorre via con lei, invece di restare
  sopra il testo e sopra il footer (che ha il suo logo).
- `pointer-events: none` e poi `auto` sul logo — la barra (invisibile) non ruba i clic al contenuto sotto; solo il
  logo resta cliccabile.

## Mettiti alla prova

### Quiz — Perché il sentinel non sta dentro `<header>`?

- [ ] Perché React non permette due `ref` nello stesso componente
- [x] Perché l'header è `position: fixed`: un figlio fermo con lui non uscirebbe mai dallo schermo
- [ ] Perché un `<div>` dentro `<header>` non è HTML valido

**Spiegazione**: l'`IntersectionObserver` avvisa quando l'elemento entra o esce dallo schermo. Un elemento dentro una
barra fissa resta sempre nello stesso punto dello schermo: non uscirebbe mai e la barra non diventerebbe mai chiara.

### Completa — Il link che non deve essere «corrente» ovunque

```tsx
<NavLink to={link.path} ___={link.path === '/'} className="site-nav__link">
    {link.label}
</NavLink>
```

**Soluzione**: `end`

**Spiegazione**: di base `NavLink` considera corrente anche un indirizzo che *inizia* con il suo (`/progetti/42` è
dentro `/progetti`). Ogni indirizzo inizia con `/`, quindi senza `end` «Home» avrebbe `aria-current="page"` su tutte
le pagine.

### Trova l'errore — Il focus che torna sempre su Chiudi

```tsx
export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);
    return <SiteMenu open={menuOpen} onClose={closeMenu} /* … */ />;
}
```

**Soluzione**: riga 3

**Spiegazione**: `closeMenu` è una funzione **nuova a ogni render**. `SiteMenu` la mette fra le dipendenze del suo
effetto, quindi a ogni render l'effetto si smonta e si rimonta: rimette il focus su «Chiudi» e ricalcola lo scroll.
Chi preme Tab vedrebbe il focus saltare indietro. La correzione: `const closeMenu = useCallback(() => setMenuOpen(false), []);`
che restituisce sempre la stessa funzione.

### Spiega a parole tue — Perché in questo progetto `navLinks` sta in un file a sé e non dentro la Navbar?

**Punti chiave**:

- lo leggono due componenti (header e footer): un elenco solo, nessuna differenza fra i due
- fuori dalla Home il footer è l'unica navigazione: una pagina che manca nell'elenco non si raggiunge
- aggiungere una pagina diventa una riga in un file di contenuti, senza toccare i componenti
- l'interfaccia `NavLink` fissa la forma: chi usa un nome di campo sbagliato viene fermato da TypeScript

## Cosa hai imparato

- **IntersectionObserver**: il browser ti avvisa quando un elemento entra o esce dallo schermo; più leggero che
  ascoltare lo scroll.
- **Stato calcolato**: `solid` e `onDark` non sono `useState`, si ricavano da altri stati e non possono contraddirli.
- **Classe di contesto**: il componente dice dove si trova (`on-dark`) e i colori seguono, `currentColor` compreso.
- **`NavLink` e `aria-current`**: la pagina corrente si segnala con un attributo che vale per lo screen reader e per il CSS.
- **Finestra di dialogo accessibile**: focus dentro (focus trap), Esc per uscire, scroll bloccato, focus restituito.
- **Portal**: `createPortal` disegna un pezzo di interfaccia altrove nel DOM, lontano da genitori che lo ritaglierebbero.
- **`useCallback`**: una funzione passata a un effetto deve restare la stessa fra un render e l'altro.
