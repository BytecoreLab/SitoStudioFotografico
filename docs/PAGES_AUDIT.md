# Audit delle pagine — SitoStudioFotografico

> Scritto il 29 novembre 2026 per TASK-001, sul branch `feature/aggiornamento-pagine` partito da `main`
> (`7c7b6c8`). È la **base di confronto** di tutte le task del piano: descrive il sito com'è oggi, non
> come sarà. Gli errori trovati qui **non sono stati corretti**: ognuno rimanda alla task che lo risolve.
>
> Come è stato fatto: lettura del codice di ogni route di `src/App.tsx`, `npm run build`, `npm run lint`,
> visita di ogni route nel browser a 1440 px e a 375 px (immagini caricate con dimensioni e peso, titoli,
> etichette dei campi, errori in console, larghezza della pagina su telefono), confronto con
> `references/design-targets/robertopanciatici.md`. I dati dei progetti sono quelli reali di Supabase.

## Riepilogo

| Route | Pagina | Stato | Problemi principali | Riferimento | Task |
|---|---|---|---|---|---|
| `/` | `Home.tsx` | **Base buona, incompleta** | Finisce dopo Chi Sono; stili in linea per i testi della hero; oro su chiaro illeggibile per il testo piccolo | Home (18 sezioni) | 012, 013, 014 |
| `/progetti` | `Projects.tsx` | **Vicina al riferimento** | Copertine PNG da 0,8–1,6 MB; ripiego su placehold.co; «Vai a: Matrimoni» porta a una pagina vuota | Portfolio | 015 |
| `/progetti/:id` | `SingleProject.tsx` | Da rifare | Testo fisso uguale per tutti; galleria con `alt=""` e `div` cliccabili; resta la storia precedente se l'id cambia e non esiste | Storia di un matrimonio | 009, 010, 016 |
| `/categoria/:slug` | `CategoryView.tsx` | Da rifare | Slug sconosciuto mostra il titolo grezzo invece di una 404; schede come `div` cliccabili; Matrimoni e Video & Drone vuote | Portfolio → collezioni | 017, 011 |
| `/about` | `About.tsx` | Da rifare | 3 foto Unsplash; originale da **14,7 MB** nel bundle; numeri non verificati; layout rotto su telefono | About | 018 |
| `/studio` | `Studio.tsx` | Da rifare | Nessuna foto; icone a carattere Unicode; testi generici (team, corporate) da confermare | Collezioni su salvia | 019 |
| `/contatti` | `Contact.tsx` | Da rifare | Telefono, email, indirizzo e orari **di esempio**; social generici; il modulo non invia nulla; campi senza etichetta associata; rotto su telefono | Contatti | 023, 024, 025, 026 |
| `/party` | `PartyCorner.tsx` | Vuota | Solo il titolo | — (brief del cliente) | 021 |
| `/faq` | — | **Non esiste** | La route non c'è: pagina bianca fra navbar e footer | FAQ | 020 |
| `*` | — | **Non esiste** | Nessuna 404: ogni indirizzo sbagliato dà una pagina bianca | — | 011 |
| `/login` | `Login.tsx` | Funziona | Campi con solo `placeholder`; titolo `h2` senza `h1`; messaggi sempre in rosso | — | (fuori dal rifacimento) |
| `/admin` | `AdminDashboard.tsx` | Funziona | Carica gli originali senza ridurli; mancano i campi nuovi dei progetti e la scheda Richieste | — | 010, 026 |

Cornice comune: Navbar → TASK-007, Footer → TASK-008, metadati e 404 → TASK-011, token e componenti →
TASK-004, testi in `src/content` → TASK-005, copie web delle foto → TASK-006, revisione dei testi → TASK-022,
accessibilità e prestazioni → TASK-027, test → TASK-002 e TASK-028.

## Build e lint

Eseguiti il 29 novembre 2026 con Node 24.19.0 e npm 11.17.0.

| Comando | Esito | Errori | Avvisi |
|---|---|---|---|
| `npm run build` (`tsc -b && vite build`) | **riuscito** in 1,1 s | 0 | 1 |
| `npm run lint` (`eslint .`) | **riuscito** | 0 | 0 |

L'avviso della build e ciò che la build rivela:

- **Bundle JavaScript da 733,75 kB** (219,20 kB gzip), oltre la soglia di 500 kB di Vite: tutte le pagine,
  compresa la dashboard admin con Swiper e la lightbox, finiscono in un unico file. Rimedio: caricare le
  route con `React.lazy` (TASK-027).
- **`DSC05416.JPG` da 14 712 kB copiato in `dist/assets/`**: è l'originale importato da `About.tsx`. Le
  altre foto in `dist` sono copie web fra 129 e 449 kB.
- `eslint .` controlla solo i file `.ts` e `.tsx` (`eslint.config.js`): gli script `.js`/`.mjs` non sono
  controllati.
- Nel codice committato non c'è ancora uno script `test`. Durante l'audit TASK-002 lo stava aggiungendo in
  parallelo nella stessa cartella (Vitest, Testing Library, `src/test/`), senza commit. Build e lint qui sopra
  sono stati eseguiti alle 16:21, prima di quelle modifiche (iniziate alle 16:22); un secondo `npm run lint`
  alle 16:32, con i file di TASK-002 presenti, è ancora senza errori né avvisi.

## Cornice comune

### Navbar (`src/components/Navbar.tsx`, `src/styles/navbar.css`)

- **La navigazione completa c'è solo in Home, ed è voluto.** Nelle altre pagine resta il logo, senza menu né
  icona: è una scelta dell'operatore, confermata il 4 dicembre 2026 ([ADR-001](adr/ADR-001-direzione-visiva.md),
  *Revisione*), non un difetto. Il problema è il footer: oggi ha solo Portfolio, Chi Sono e Contatti, quindi da
  quelle pagine non si raggiungono **Lo Studio** e **Party Corner**. Lo risolve TASK-008 con i link a tutte le
  pagine pubbliche.
- Trasparente sempre; logo e link cambiano colore leggendo `data-nav-theme="dark"` sotto la barra: funziona.
- Stili in linea per i link (6 blocchi `style`) e oro `#C9A84C` scritto nel codice; il pulsante «Party
  Corner» in oro su cielo chiaro, in Home, si legge a fatica.
- Menu a tendina su telefono: si chiude con Esc e allargando la finestra; `aria-expanded` e
  `aria-controls` corretti.

### Footer (`src/components/Footer.tsx`)

- 10 blocchi di stili in linea, nessun CSS dedicato.
- `marginTop: 4rem` lascia una fascia chiara vuota fra l'ultima sezione e il footer (si vede in tutti gli
  screenshot).
- Mancano: link a Lo Studio, FAQ, Party Corner; social; pulsante «Scrivimi»; griglia di foto; P.IVA;
  Privacy e Cookie.
- «Admin Area» in bianco al 22 % su `#252823`: contrasto 2,0:1.

### Documento e stili globali (`index.html`, `src/styles/index.css`)

- `<html lang="en">` su un sito in italiano: i lettori di schermo leggono con la pronuncia inglese.
- `<title>sito-studio-react</title>` uguale per tutte le pagine; nessuna `meta description` (TASK-011).
- `--font-main` dichiara **Inter, che il sito non carica**: chi non l'ha installato vede Segoe UI o Roboto.
  I titoli usano Georgia scritto pagina per pagina (21 volte in 7 file, di cui 7 in `portfolio.css`).
  TASK-003 sceglie i font, TASK-004 li installa con Fontsource.
- Mancano i token per oro, serif, scala tipografica ed easing: oro e Georgia sono ripetuti in ogni file.
- I `Variants` di Framer Motion (`fadeUp`, `reveal`, `zoom`, `EASE`) sono copiati in Home, Projects e
  PhotoStrip (TASK-004 → `src/lib/motion.ts`).
- Nessuna regola per `prefers-reduced-motion`, salvo il ritorno in cima del Portfolio; IntroSplash e
  parallasse lo ignorano per scelta dichiarata nel codice.

### Contrasti misurati (WCAG AA chiede 4,5:1 per il testo normale)

| Coppia | Dove | Contrasto |
|---|---|---|
| oro `#C9A84C` su `--bg-primary #F4F5F0` | eyebrow Portfolio, link «Scopri di più», Contatti | **2,09:1** |
| oro su `--bg-secondary #E8EAE3` | eyebrow «Chi Sono» in Home | **1,88:1** |
| oro su `--bg-dark #2F332D` | eyebrow sulle fasce scure | 5,63:1 ✓ |
| `#aaa` su `--bg-primary` | etichette dei campi in Contatti | **2,12:1** |
| bianco su `--bg-sage-deep #A7AE9E` | «Catalogo dei lavori» e nomi delle schede nel Portfolio | **2,28:1** |
| bianco al 40 % su `--bg-dark` | etichette dei numeri in Chi Sono | **3,44:1** |
| `#777` su `--bg-secondary` | testi dei valori in Chi Sono | **3,69:1** |
| `#888` su `--bg-darkest` | testo del footer | **4,21:1** |
| `--text-secondary #5E6159` su `--bg-primary` | testi del Portfolio | 5,76:1 ✓ |

L'oro su fondo chiaro va bene per linee e decorazioni, non per il testo: serve `--gold-text` (TASK-004).

## Route per route

### `/` — Home

- **Stato**: base aggiornata e da tenere: IntroSplash con il logo, HeroSlideshow con tre copie web (248–449
  kB), didascalie che compaiono sulla prima foto, Chi Sono con la foto che si scopre e la cornice oro.
  **Finisce dopo Chi Sono**: delle 18 sezioni del riferimento ci sono la 1 e, in parte, la 6.
- **Stili in linea**: 12 blocchi, tutti nei testi (eyebrow, titolo Georgia, pulsante, paragrafi); il layout
  è già in `home.css`.
- **Immagini**: tutte locali e leggere (`src/assets/hero/`, `src/assets/web/ritratto-michele.jpg`, 131 kB).
- **Dati da verificare**: «Da anni racconto storie», «Lavoro in tutta la Campania e su tutto il territorio
  nazionale», «Wedding Photographer · Campania · Italia».
- **Accessibilità**: un solo `h1`; pulsante «Scorri ↓» è un vero `button`; eyebrow «Chi Sono» e link
  «Scopri di più» in oro su chiaro (1,88:1 e 2,09:1).
- **Riferimento**: Home, sezioni 1–18 della scheda.
- **Task**: TASK-012 (hero, dichiarazioni, foto a tutto schermo, Chi Sono su salvia), TASK-013 (collage, fascia
  B/N, evento in evidenza, collezioni), TASK-014 (invito, testimonianze, ultimi lavori, invito finale).
- **Da chiedere al cliente**: testo della dichiarazione dello studio, citazioni e testimonianze reali con
  consenso, foto per collage, fascia B/N e inviti.

### `/progetti` — Portfolio

- **Stato**: già molto vicino al riferimento: PhotoStrip con fascia salvia, titolo «Racconti in evidenza»,
  barra «Vai a», racconti alternati da Supabase, invito su foto con parallasse, catalogo su salvia, pulsante
  per tornare in cima. Un solo blocco di stile in linea.
- **Immagini**: striscia e invito locali e leggeri (129–449 kB). Le **copertine arrivano da Supabase
  Storage come PNG da 845–1 571 kB** (sono schermate, es. `Immagine 2026-04-09 232852.png`, non copie web).
  Se una copertina manca si carica un segnaposto da **placehold.co**.
- **Dati**: oggi 2 progetti, entrambi in «Feste ed Eventi»; nessun matrimonio pubblicato. Le frasi della
  fascia («Matrimoni ed eventi esclusivi in Campania», «Disponibile su tutto il territorio nazionale») sono
  da confermare.
- **Accessibilità**: «Catalogo dei lavori» e nomi delle schede in bianco su salvia piena (2,28:1); eyebrow
  «Portfolio» in oro (2,09:1). In console: avviso di Framer Motion «ensure that the container has a
  non-static position» per `useScroll` dell'invito.
- **Altro**: «Vai a: Matrimoni» e «Video & Drone» portano a pagine vuote finché non ci sono progetti.
- **Riferimento**: Portfolio (manca la striscia di 4 foto con titolo, l'invito Instagram, la citazione).
- **Task**: TASK-015; i campi nuovi (luogo, in evidenza, ordine) da TASK-009 e TASK-010.

### `/progetti/:id` — Storia del progetto

- **Stato**: da rifare come storia editoriale. Oggi: slideshow Swiper a 75 vh con sfondo sfocato, titolo,
  **testo fisso uguale per tutti** («Esplora l'intera galleria…»), griglia di foto con lightbox. 15 blocchi
  di stile in linea; `color: var(--accent-color)` sulla categoria.
- **Immagini**: le stesse PNG di Supabase (845–1 571 kB l'una), caricate due volte (slideshow e griglia),
  senza `loading="lazy"`.
- **Bug trovato**: navigando dentro il sito da una storia a un id che non esiste resta visibile la storia
  precedente (lo stato non si azzera quando cambia `id`, e in caso di errore non viene messo a `null`).
  Aprendo direttamente lo stesso indirizzo compare correttamente «Progetto non trovato.». Supabase risponde
  406 a `.single()` senza righe.
- **Accessibilità**: le foto della griglia hanno `alt=""` e sono `div` con `onClick`, quindi non si aprono da
  tastiera; l'effetto zoom è fatto con `onMouseOver` in linea.
- **Riferimento**: Storia di un matrimonio (hero B/N, crediti su salvia, sequenza editoriale, invito).
- **Task**: TASK-016 (pagina), TASK-009 e TASK-010 (luogo, data, introduzione, crediti).
- **Da chiedere al cliente**: luogo, data e crediti (location, fiori, abito, musica…) dei progetti già caricati.

### `/categoria/:slug` — Collezioni

- **Stato**: da rifare. Titolo, griglia di schede (`minmax(350px, 1fr)`), stato vuoto con bordo tratteggiato.
  11 blocchi di stile in linea, Georgia e oro scritti nel codice.
- **Dati**: `matrimoni` e `video-drone` vuote, `feste-ed-eventi` con 2 progetti.
- **Problemi**: uno slug sconosciuto (`/categoria/inesistente`) mostra «inesistente» come titolo e «Nessun
  progetto trovato» invece di una 404; le schede sono `div` con `onClick` + `navigate` (non raggiungibili
  da tastiera, niente apertura in una nuova scheda); a 375 px la griglia allarga la pagina a 382 px.
- **Riferimento**: Portfolio → griglia collezioni; Home → collezioni su salvia.
- **Task**: TASK-017; la 404 con TASK-011.

### `/about` — Chi Sono

- **Stato**: da rifare. Hero scura a tutto schermo, bio con tre foto sovrapposte, numeri, valori, invito.
  **35 blocchi di stile in linea**.
- **Immagini**: **3 foto Unsplash** (hero `photo-1554048612`, 106 kB; «Michele De Marco 2» e «al lavoro», che
  non ritraggono Michele) e l'**originale `DSC05416.JPG` da 14,7 MB, 7008×4672 px**, mostrato in un riquadro
  di circa 400 px.
- **Dati non verificati**: «50+ Matrimoni fotografati», «50+ Eventi realizzati», «100+ Clienti soddisfatti»;
  «Attrezzatura di ultima generazione e anni di esperienza».
- **Accessibilità**: `alt="about hero"`, `alt="Michele De Marco 2"` (falsi); etichette dei numeri in bianco al
  40 % (3,44:1) e testi dei valori `#777` (3,69:1); l'invito usa `<a href="/contatti">` e ricarica tutta la
  pagina invece di usare `Link`.
- **Telefono**: le griglie in linea (`1fr 1fr` con 6 rem di spazio, `repeat(3, 1fr)`) non cambiano su
  telefono: a 375 px la pagina diventa larga 484 px.
- **Riferimento**: About (hero B/N, bio a due colonne, fascia salvia, manifesto, invito).
- **Task**: TASK-018; copia web della foto con TASK-006.
- **Da chiedere al cliente**: biografia, numeri reali o nessun numero, ritratti di Michele al lavoro.

### `/studio` — Lo Studio

- **Stato**: da rifare. Hero scura, griglia di 6 servizi con icone a carattere Unicode (◎ ▷ ◇ △ ◈ ✦), citazione.
  13 blocchi di stile in linea; nessuna foto.
- **Dati da confermare**: «Servizi Corporate» (personal branding, eventi aziendali), «Il Team» («staff
  qualificato… operatori video, dronisti»), comunioni e battesimi fra gli eventi. La citazione «La fotografia
  è l'arte di congelare il tempo» non ha un autore.
- **Accessibilità**: titoli dei servizi come `p` invece di `h2`/`h3`; le icone vengono lette dai lettori di
  schermo.
- **Riferimento**: Collezioni su salvia della Home e del Portfolio.
- **Task**: TASK-019.
- **Da chiedere al cliente**: elenco reale dei servizi, se c'è davvero un team, se si fanno servizi corporate.

### `/contatti` — Contatti

- **Stato**: da rifare. Hero scura con `marginTop: 80px` (lascia una fascia chiara sopra), colonna di
  informazioni, modulo. **37 blocchi di stile in linea**.
- **Dati di esempio**: telefono `+39 333 123 4567`, email `info@micheledemarco.it`, indirizzo «Via Roma 12,
  Napoli», orari, link a `https://instagram.com` e `https://facebook.com` generici.
- **Modulo**: `handleSubmit` mostra «Messaggio inviato!» **senza inviare né salvare nulla**; nessuna
  validazione oltre a `required`; nessun consenso privacy. Il riferimento chiede anche data, luogo e «come
  ci hai conosciuto».
- **Accessibilità**: **le 5 `label` non sono collegate ai campi** (mancano `htmlFor`/`id`): i lettori di
  schermo annunciano campi senza nome; etichette `#aaa` su chiaro (2,12:1); `outline: none` sui campi, quindi
  nessun segno del focus da tastiera.
- **Telefono**: griglia in linea `1fr 1.5fr` con 6 rem di spazio: a 375 px la pagina diventa larga 535 px e il
  modulo esce dallo schermo.
- **Riferimento**: Contatti (fascia salvia, modulo a campi pieni, nessun indirizzo esposto).
- **Task**: TASK-023 (pagina), TASK-024 (Privacy e Cookie), TASK-025 (tabella con RLS), TASK-026 (invio e
  scheda Richieste).
- **Da chiedere al cliente**: telefono, email, social reali; se mostrare indirizzo e orari; testo del consenso.

### `/party` — Party Corner

- **Stato**: vuota, solo `<h1>Party Corner</h1>` con 5 rem di margine. È però nella navbar della Home come
  pulsante in evidenza.
- **Riferimento**: nessuno; dipende dal brief del cliente.
- **Task**: TASK-021.
- **Da chiedere al cliente**: che cosa offre il Party Corner (noleggio, allestimenti, photobooth?), con quali
  foto, a chi si rivolge.

### `/faq` — FAQ (da creare)

- **Stato**: la route non esiste. Visitandola React Router avvisa «No routes matched location "/faq"» e resta
  una pagina bianca fra navbar e footer.
- **Riferimento**: FAQ (hero su salvia con invito, blocco foto + testo, domande e risposte, invito).
- **Task**: TASK-020; contenuti in `src/content/faq.ts` con TASK-005.
- **Da chiedere al cliente**: le domande vere che ricevono (tempi di consegna, acconto, trasferte, numero
  di foto, video, drone…) e le risposte.

### `*` — Pagina non trovata (da creare)

- **Stato**: manca la route `*`: ogni indirizzo sbagliato dà una pagina bianca. Insieme alla categoria
  sconosciuta e all'id inesistente, serve un'unica pagina 404.
- **Task**: TASK-011.

### `/login` e `/admin` — Area riservata

- **Stato**: funzionano; restano fuori dal rifacimento grafico (MASTER_PROMPT, «Fuori scope»).
- **Login**: campi con solo `placeholder`, titolo `h2` senza `h1`, messaggio «Controllo in corso…» in rosso
  come gli errori; dopo l'accesso `window.location.href = '/'` ricarica il sito.
- **Admin** (`/admin` senza accesso porta a `/login`, verificato): 42 blocchi di stile in linea; **carica i
  file così come sono** (le copertine attuali pesano 0,8–1,6 MB; un originale dei reportage nuovi ne pesa
  10–36), senza ridurli; i caricamenti della galleria non controllano l'errore di ogni file.
- **Task**: TASK-010 (campi nuovi dei progetti), TASK-026 (scheda Richieste). La riduzione delle foto al
  caricamento non è nel piano: annotata in *Note* di TASK-001.

## Foto nuove: `src/assets/photos/` e `src/assets/photos (1)/`

Comparse il 29 novembre 2026, non ancora usate dal codice. Sono **due reportage di matrimonio completi**,
esportati da Lightroom Classic 15.6, dai preparativi alla festa.

| Cartella | Scatti | Peso | Data (EXIF) | Fotocamere | Orizzontali / verticali | Varianti `-2`/`-3` |
|---|---|---|---|---|---|---|
| `photos/Galleria/` | 669 JPG | 6,2 GB (fino a 32,8 MB l'uno) | 19 luglio 2026 | Sony ILCE-7M4 (555), Canon EOS R (114) | 471 / 198 | 80 |
| `photos (1)/Galleria/` | 862 JPG | 10,1 GB (fino a 36,3 MB l'uno) | 14 giugno 2026 | Sony ILCE-7M4 (654), Sony ILCE-7RM5 (208) | 691 / 171 | 73 |

Nessun file è in comune fra le due cartelle (stesso nome e stesso peso): sono due servizi diversi, non un
doppio download. Le varianti con suffisso `-2`/`-3` sono spesso la versione in bianco e nero dello stesso
scatto.

Che cosa contengono, da un campione di 30 scatti per cartella:

- **19 luglio**: preparativi della sposa e dello sposo in casa, ritratti con i genitori, la sposa su una
  Vespa rossa, cerimonia in chiesa, ritratti di coppia in un parco e su uno scalone, ricevimento in una sala
  con vetrate, buffet, festa serale con luci; molte varianti in B/N.
- **14 giugno**: preparativi in un paese di collina (balconi, vicoli, montagne sullo sfondo), damigelle in
  rosso, uscita della sposa con il nastro, cerimonia e firma in chiesa, lancio del riso, ritratti di coppia
  in giardino, ricevimento in una sala bianca con colonne e fontana, festa.

Decisioni e conseguenze:

- **Non sono in git**: 16,3 GB in tutto non possono stare nel repository (GitHub consiglia di restare sotto
  1–5 GB e rifiuta i push troppo grandi). `.gitignore` ora esclude `/src/assets/photos*/`, così anche un
  futuro `photos (2)` resta fuori. Gli originali restano solo sul PC: **serve una copia di sicurezza fuori
  dal repository** (disco esterno o cloud).
- **Colmano il buco più evidente del sito**: oggi non c'è nessun matrimonio pubblicato e
  `/categoria/matrimoni` è vuota. Questi due servizi possono diventare le prime due **storie** del Portfolio
  (TASK-016), con luogo e crediti, e fornire le foto per hero, collage, fascia B/N, inviti e griglia del
  footer (TASK-006, TASK-012–014).
- **Solo copie web**: ogni foto entra nel sito ridotta con `scripts/ottimizza-foto.ps1` (2200 px per il tutto
  schermo, 1400 px per il resto, sotto i 600 kB). Caricare gli originali dalla dashboard admin
  riempirebbe in fretta lo Storage di Supabase (piano gratuito: 1 GB).
- **Consenso**: nelle foto ci sono sposi, invitati e **bambini** riconoscibili. Prima di pubblicarle serve il
  consenso degli sposi (e dei genitori per i minori) o una scelta di scatti senza volti di terzi.

## Asset tracciati ma non usati dal codice

| File | Peso | Nota |
|---|---|---|
| `src/assets/FotoPerHome/*.jpg.jpeg` (5) | 2,0–5,4 MB | originali delle copie in `src/assets/web/`: tenuti apposta |
| `src/assets/hero-originali/*.jpg.jpeg` (2) | 8,4 MB | originali di due foto della hero: tenuti apposta |
| `src/assets/wetransfer_…/` (Copertina, Feste ed Eventi, Matrimoni, ProgettoMatrimonio) | 2,5–8,3 MB | candidati per TASK-006; `ProgettoMatrimonio` duplica 4 file di `Matrimoni` e `Feste ed Eventi` |
| `src/assets/Rosa e Bianco Moda Vendita Post Instagram (1).jpg.jpeg` | 11,9 MB | grafica Instagram, non una foto del sito |
| `src/assets/Immagine 2026-04-10 *.png` (5) | 0,9–1,6 MB | schermate, probabilmente le stesse caricate su Supabase |
| `src/assets/cover-*.png` (3) | 0,9–1,8 MB | vecchie copertine delle categorie |
| `src/assets/hero.png`, `react.svg`, `vite.svg`, `javascript.svg` | 1–44 kB | resti del modello di Vite |
| `src/components/PhotoDeck.tsx`, `StickyScrollSection.tsx` | — | componenti non importati da nessuna pagina |

Nessun file tracciato supera i 50 MB (il più grande è `DSC05416.JPG`, 14 MB). Il video
`Trailer/v&a trailer.mp4` (1 GB) e `.env.local` sono esclusi da `.gitignore`. Che cosa togliere fra questi
asset lo decide l'operatore: non è stato cancellato nulla.

## Dati da chiedere al cliente

Raccolti da tutte le route, in ordine di urgenza per il piano:

1. **Contatti reali**: telefono, email, profilo Instagram e Facebook; se mostrare indirizzo e orari; P.IVA.
2. **Consenso alla pubblicazione** dei due reportage nuovi (19 luglio e 14 giugno 2026) e delle foto già online,
   con attenzione ai minori.
3. **Luogo, data e crediti** dei matrimoni e dei progetti da pubblicare (location, organizzazione, fiori, abito,
   musica).
4. **Numeri di Chi Sono** (matrimoni, eventi, clienti) o la scelta di non mostrarli; pubblicazioni e premi
   solo se reali.
5. **Testimonianze** di clienti reali, con consenso e nome da mostrare.
6. **Testi**: dichiarazione dello studio, biografia di Michele, stile in una frase, servizi reali (team,
   corporate, comunioni e battesimi sì o no).
7. **Domande e risposte** per la FAQ.
8. **Party Corner**: che cosa offre e con quali foto.
9. **Privacy e Cookie policy** validate dal titolare.

### Campi vuoti in `src/content` (aggiornato da TASK-005, 29 novembre 2026)

Da TASK-005 i dati e i testi condivisi stanno in `src/content/`. Un campo vuoto non è un errore: è un dato
che manca, e la parte di pagina che lo mostrerebbe **non compare**. Per riempirlo: chiederlo a Michele,
scriverlo nel file, togliere la riga da questa tabella. I dati di esempio di `/contatti` (telefono, email,
indirizzo, orari, link generici ai social) sono stati tolti dal codice; un test (`src/content/site.test.ts`)
diventa rosso se tornano.

| File | Campo | Oggi | Da chiedere a Michele | Dove comparirà |
|---|---|---|---|---|
| `site.ts` | `phone` | vuoto | il numero da pubblicare | Contatti, footer |
| `site.ts` | `email` | vuoto | l'indirizzo email da pubblicare | Contatti, footer |
| `site.ts` | `address` | vuoto | se mostrare un indirizzo (il riferimento non lo espone) | Contatti |
| `site.ts` | `hours` | vuoto | se ci sono orari o si riceve solo su appuntamento | Contatti |
| `site.ts` | `vatNumber` | vuoto | la partita IVA | footer (TASK-008) |
| `site.ts` | `instagramUrl` | vuoto | l'indirizzo completo del profilo | navbar, footer, Contatti, invito Instagram del Portfolio |
| `site.ts` | `facebookUrl` | vuoto | l'indirizzo completo della pagina | navbar, footer, Contatti |
| `site.ts` | `claim` | «Emozioni da rivivere per sempre.» (titolo della hero di oggi) | conferma, o una frase sua | metadati, footer |
| `site.ts` | `area` | «Campania» | conferma; e se lavora davvero «su tutto il territorio nazionale» | hero, Chi Sono, FAQ sulle trasferte |
| `categories.ts` | `cover` di Feste ed Eventi | vuota | una foto di una festa vera (la candidata di TASK-006 è il ricevimento di un matrimonio) | collezioni della Home (TASK-013) |
| `categories.ts` | `cover` di Matrimoni | provvisoria (`galleria-2-velo-tramonto.jpg`) | la sceglie TASK-006 con l'operatore | collezioni della Home |
| `categories.ts` | `description` | vuota | una frase per categoria, se la vuole | `/categoria/:slug` |
| `services.ts` | `video` (provisional) | «Realizziamo film emozionali del tuo matrimonio.» | il testo del servizio video | Lo Studio, Contatti |
| `services.ts` | `eventi` (provisional) | il testo di prima | se fa davvero comunioni, battesimi ed eventi aziendali | Lo Studio, Contatti |
| `services.ts` | `corporate` (provisional) | il testo di prima | se fa servizi per le aziende; se no, il servizio si toglie | Lo Studio, Contatti |
| `services.ts` | `party` | non c'è | che cosa offre il Party Corner (TASK-021) | Lo Studio, Contatti, Party Corner |
| `testimonials.ts` | tutto | vuoto | testimonianze reali, con consenso scritto e nome da mostrare | Home (TASK-014), storie |
| `press.ts` | tutto | vuoto | pubblicazioni reali, se ci sono | Home (TASK-014) |
| `faq.ts` | `answer` delle 9 domande proposte | vuote, tutte provisional | quali domande tenere, quali aggiungere, le risposte | `/faq` (TASK-020) |

Restano scritti nelle pagine, fuori da `src/content` (li spostano le task delle pagine): i numeri di Chi Sono
(«50+», «100+», TASK-018), «Campania · Italia» e «su tutto il territorio nazionale» in Home (TASK-012),
«Disponibile su tutto il territorio nazionale» nella striscia del Portfolio (TASK-015), «in tutta Italia» nel
footer (TASK-008), «Il Team» e «Tecnica e Passione» in Lo Studio (TASK-019).

### Decisione dell'operatore: eliminata la sezione Video & Drone (29 novembre 2026)

Durante TASK-005 l'operatore ha chiesto di eliminare la sezione droni. Fatto in questa task:

- la categoria `video-drone` non c'è più in `src/content/categories.ts`: sparisce dalla barra «Vai a» del
  Portfolio, e `/categoria/video-drone` diventa uno slug sconosciuto (mostra lo slug grezzo finché TASK-011 e
  TASK-017 non aggiungono la 404);
- il servizio «Videomaking & Drone» è diventato «Videomaking», senza la frase sulle riprese con drone;
- tolti «dronisti» da «Il Team» in Lo Studio e «riprese con drone» dalla biografia in Chi Sono;
- tolta l'opzione «Video & Drone» dalle due tendine della dashboard admin.

Allineati alla chiusura di TASK-005 (4 dicembre 2026): TASK-013, TASK-023, `.aicos/plan.json`,
`docs/design-system.md` e `references/design-targets/robertopanciatici.md` (riga 12). Restano da allineare
`docs/ASSETS.md` (riga «collezione Video & Drone», di TASK-006) e la pagina di prova `src/dev/Specimen.tsx`. Il file `src/assets/cover-drone.png` resta nel repository, non usato.

## Screenshot di riferimento

In `references/screenshots/`, a pagina intera, presi il 29 novembre 2026 dal server di sviluppo con i dati
reali di Supabase:

| File | Pagina | Larghezza |
|---|---|---|
| `home-1440.jpg` | Home, con le scritte della hero visibili | 1440 px |
| `home-375.jpg` | Home | 375 px |
| `portfolio-1440.jpg` | Portfolio con i 2 progetti attuali | 1440 px |
| `portfolio-375.jpg` | Portfolio | 375 px |

Si rifanno, per il confronto «dopo», con il sito avviato (`npm run dev`):

```powershell
node scripts/screenshot-pagine.mjs http://localhost:5180 dopo
```

Lo script apre Chrome (o Edge) senza finestra, scorre ogni pagina perché le sezioni animate compaiano,
aspetta foto e scritte della hero e salva `home-1440-dopo.jpg` e gli altri accanto a questi.
