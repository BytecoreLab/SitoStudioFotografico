# ADR-002 — Navigazione: header completo solo in Home, solo il logo nelle altre pagine

- **Stato**: ACCETTATO per la parte decisa dall'operatore (navbar completa solo in Home, 4 dicembre 2026);
  **varianti dell'header della Home scelte dall'agente, DA CONFERMARE in review** (l'operatore non poteva
  seguire la task: vedi *Varianti*)
- **Data**: 4 dicembre 2026
- **Task**: [TASK-007](../../tasks/TASK-007.md) · **Fase**: [PHASE 2](../phases/PHASE_2.md)
- **Dipende da**: [ADR-001](ADR-001-direzione-visiva.md), sezione *Revisione* del 4 dicembre 2026
- **Riferimento**: [scheda di robertopanciatici.com](../../references/design-targets/robertopanciatici.md#header-e-menu)

## Contesto

Il riferimento ha lo stesso header in tutte le pagine: trasparente sopra la prima foto, poi una barra chiara
fissa con logo, link e un pulsante «Contatti» a contorno; da telefono un menu a tutta pagina con «Chiudi».

Il nostro sito oggi mostra la navbar completa solo in Home; nelle altre pagine c'è solo il logo, che riporta
alla Home. Nella revisione di ADR-001 ci si chiedeva se fosse un difetto da correggere.

Prima di questa task l'elenco delle pagine era scritto dentro `Navbar.tsx` (senza FAQ e con Party Corner a parte)
e il footer aveva un suo elenco diverso, di tre voci: una pagina aggiunta in un posto mancava nell'altro.

## Decisione

### 1. Dove c'è l'header completo — scelta dell'operatore

Data dall'operatore in chat il 4 dicembre 2026, già registrata in ADR-001 *Revisione*:

- **In Home** l'header segue il riferimento (punto 3).
- **In tutte le altre pagine** (pubbliche, login e dashboard comprese) l'header mostra **solo il logo**: nessun
  link, nessun pulsante, nessuna icona del menu. Il logo porta alla Home. La barra non blocca i clic sul contenuto
  sotto di lei (solo il logo è cliccabile).
- Fuori dalla Home **si naviga dal footer** ([TASK-008](../../tasks/TASK-008.md)), che legge lo stesso elenco.

Non è un difetto: nessuna task, review o verifica deve aggiungere link o menu all'header delle altre pagine.

### 2. Un solo elenco di pagine — `src/content/navigation.ts`

```ts
export interface NavLink { label: string; path: string }
export const navLinks: readonly NavLink[] = [
    Home /, Portfolio /progetti, Lo Studio /studio, Chi Sono /about,
    FAQ /faq, Party Corner /party, Contatti /contatti,
];
```

Lo leggono Navbar e Footer. L'ordine è quello dei menu. Party Corner diventa una voce come le altre (prima era un
pulsante oro a parte); Contatti nell'header della Home diventa il pulsante a contorno (punto 3), nel menu a tutta
pagina e nel footer resta una voce.

### 3. L'header della Home

| Stato | Quando | Aspetto |
|---|---|---|
| **Trasparente** | sopra la prima schermata (la hero) | nessun fondo; logo bianco, link bianchi, «Contatti» a contorno bianco; icone social se ci sono |
| **Fisso chiaro** | dopo la prima schermata | barra `--bg-primary` alta `--header-h` con un filo in basso; logo nero, link antracite, «Contatti» a contorno antracite |
| **Telefono e tablet** (sotto 1100 px) | sempre | logo e icona del menu (due linee); niente link nella barra |
| **Menu a tutta pagina** | icona del menu | copre lo schermo, fondo chiaro, logo e «Chiudi» in alto, tutte le voci di `navLinks` in serif grande, icone social e voci dell'admin in basso |

Come funziona:

- **Il passaggio allo stato fisso** lo decide un *sentinel*: un elemento invisibile alto quanto la prima schermata
  (meno l'header), osservato da un `IntersectionObserver`. Quando esce dallo schermo la barra diventa chiara. Niente
  calcoli a ogni scroll.
- **Il colore sulle zone `data-nav-theme="dark"`** resta come prima: nello stato trasparente (e nelle altre pagine,
  dove c'è solo il logo) l'header guarda che cosa ha sotto e diventa chiaro sulle zone scure, scuro sulle chiare.
  Lo fa aggiungendo la classe di contesto `.on-dark` di `tokens.css`: testo bianco e oro chiaro, come le altre zone
  scure del sito.
- **La pagina corrente** ha `aria-current="page"` (lo mette `NavLink` di React Router) e una linea sotto.
- **«Contatti»** è un `OutlineButton` che porta a `/contatti`: tono chiaro nello stato trasparente, scuro nella barra.
- **Icone social** da `siteConfig` con `socialLinks()`: compaiono solo se il link c'è. Oggi `siteConfig` non ne ha,
  quindi non se ne vede nessuna.
- **Admin**: con una sessione aperta compaiono «Logout» e, per un admin, «Dashboard», come prima.
- **Menu a tutta pagina**: è una finestra di dialogo (`role="dialog"`, `aria-modal`), montata in fondo al `<body>`
  così nessun genitore la ritaglia. Quando si apre il focus va su «Chiudi», `Tab` gira solo dentro il menu, `Esc`
  lo chiude, lo scroll della pagina sotto è bloccato; quando si chiude il focus torna all'icona del menu. Si chiude
  anche toccando una voce o allargando la finestra oltre 1100 px.

### 4. Varianti dell'header della Home — scelte dall'agente, da confermare

La task chiedeva di far scegliere all'operatore, che però non poteva seguire. L'agente ha scelto la variante
consigliata; cambiarla è una modifica piccola (Navbar e navbar.css).

**A. Che cosa c'è nello stato trasparente, su schermo largo**

| Variante | Descrizione | |
|---|---|---|
| A1 | Come il riferimento alla lettera: logo, icone social e icona del menu; i link compaiono solo nella barra fissa | |
| **A2 ✓** | Logo, link e «Contatti» già sulla hero, in bianco; nella barra fissa le stesse voci in antracite | **scelta** |

Perché A2: su computer i link si vedono subito, senza aprire un menu (un clic in meno per arrivare al Portfolio),
e l'header non cambia forma passando alla barra, cambia solo colore: meno movimento, nessun salto. Con A1 il menu a
tutta pagina servirebbe anche su computer e la Home oggi non ha icone social da mostrare (resterebbe solo il logo e
un'icona). A2 è anche quello che il sito faceva già.

**B. Fondo del menu a tutta pagina**

| Variante | Descrizione | |
|---|---|---|
| **B1 ✓** | Chiaro (`--bg-primary`), voci in Playfair 300 antracite, la voce corrente con la linea d'oro | **scelta** |
| B2 | Scuro (`--bg-dark`), voci bianche, oro chiaro | |

Perché B1: continua la barra fissa chiara (che è da dove si apre quasi sempre il menu dopo il primo scroll),
e il serif grande su fondo chiaro è la tipografia editoriale del riferimento.

**C. Soglia fra barra con i link e icona del menu**: **1100 px**. Con sei link, il pulsante e il logo, sotto i
1100 px le voci si toccano. Prima la soglia era 980 px, ma le voci erano meno.

## Conseguenze

- **Positive**: un solo elenco di pagine per header e footer; la Home ha l'header del riferimento; il menu da
  telefono è usabile da tastiera e da screen reader; il passaggio alla barra fissa non costa nulla durante lo scroll.
- **Da pagare**:
  - Fuori dalla Home l'unica navigazione è il footer: una pagina che manca in `navLinks` non si raggiunge (rischio
    già scritto in PHASE_2).
  - `/faq` è nell'elenco ma la pagina arriva con [TASK-020](../../tasks/TASK-020.md); fino ad allora il link porta a
    una pagina vuota (la 404 arriva con [TASK-011](../../tasks/TASK-011.md)).
  - Le varianti A2, B1 e la soglia di 1100 px vanno confermate dall'operatore in review.

## Alternative scartate

- **Header completo in tutte le pagine**, come il riferimento: scartato dall'operatore il 4 dicembre 2026.
- **Stato fisso calcolato a ogni scroll** (`window.scrollY > altezza della hero`): funziona, ma lavora a ogni
  evento di scroll; il sentinel con `IntersectionObserver` avvisa solo quando la soglia si passa.
- **Due elenchi di pagine** (uno in Navbar e uno in Footer): è quello che c'era, e i due elenchi erano già diversi.
