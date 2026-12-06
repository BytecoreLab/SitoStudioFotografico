# Design system — SitoStudioFotografico

> Prima versione, scritta con [TASK-003](../tasks/TASK-003.md) il 29 novembre 2026. Dipende da
> [ADR-001](adr/ADR-001-direzione-visiva.md), **approvato** dall'operatore il 29 novembre 2026: coppia B
> (Playfair + Jost), titoli 300, accenti più pieni, oro parco, pulsanti neutri; header completo **solo in Home** (rivisto il 4 dicembre 2026: nelle altre pagine solo il logo, per scelta).
> **Dal [TASK-004](../tasks/TASK-004.md) il design system esiste nel codice**: token in `src/styles/tokens.css` (§3),
> font in `src/styles/fonts.css` (§6), movimento in `src/lib/motion.ts` (§7), componenti in `src/components/ui/` (§8).
> Home e Portfolio li usano già.
> Riferimento: [scheda di robertopanciatici.com](../references/design-targets/robertopanciatici.md).
> Prova dal vivo: `npm run dev`, poi `/__specimen`.

## 1. Riferimento e base a confronto

Misure prese il 29 novembre 2026 nel browser, a 1440 × 900 e 375 × 812 (stili calcolati del riferimento,
screenshot di `references/screenshots/` per il sito).

### Impianto

| Elemento | Riferimento | Sito oggi | Decisione |
|---|---|---|---|
| Contenitore | 1200 px centrato | 1100–1200 px, diverso per sezione | **1200 px** (`--container`) |
| Margine laterale | ~38 px a 375 px, 120 px a 1440 (dal contenitore) | `clamp(1.5rem, 5vw, 3rem)` | resta il nostro: 24 px a 375 lasciano più foto |
| Spazio verticale fra sezioni | ~110–140 px di respiro interno, sezioni alte 360–1 700 px | `clamp(4.5rem, 9vw, 7rem)` – `clamp(5rem, 10vw, 9rem)` | **`clamp(4.5rem, 10vw, 9rem)`** (`--space-section`) |
| Sezioni in Home | 18 | 3 (intro, hero, Chi Sono) | mappa al punto 4 |
| Hero | 100 vh, due foto affiancate, titolo maiuscolo | 100 svh, slideshow a foto intere, titolo su due righe | resta la nostra slideshow; variante a coppie verticali da valutare |
| Header in cima | trasparente: logo, social, icona menu | trasparente: logo e link (solo in Home) | in Home come il riferimento (TASK-007); nelle altre pagine **solo il logo**, voluto |
| Header dopo lo scroll | barra chiara `#F7F7F7` fissa, alta 90 px, link + «Contatti» a contorno | resta trasparente, cambia solo il colore del logo | in Home barra chiara `--bg-primary` alta 80–90 px; nelle altre pagine solo il logo |

### Tipografia

| Ruolo | Riferimento 1440 / 375 | Sito oggi | Proposta (coppia B) |
|---|---|---|---|
| Titolo hero | Silk Serif Extra Light 100 / 55 px, maiuscolo, interlinea 1,2 | Georgia 300→400, `clamp(2.5rem, 6vw, 5rem)` | Playfair 300, `clamp(3rem, 2rem + 5.5vw, 6.25rem)` (100 / 53 px), interlinea 1,08 |
| Titolo maiuscolo («THE VISION») | 120 / 42 px | Georgia `clamp(2.6rem, 6.5vw, 5.2rem)` | Playfair 300 maiuscolo, `clamp(2.75rem, 1.5rem + 6.5vw, 7.5rem)` (118 / 48 px) |
| Nome nella presentazione | Silk Serif Regular 70 px | Georgia 2,2–2,8 rem | Playfair 300, `clamp(2.5rem, 1.5rem + 3.6vw, 4.375rem)` |
| Titolo di sezione | 55–65 / 30–35 px, interlinea 1,2 | Georgia `clamp(2.1rem, 4.2vw, 3.5rem)` | Playfair 300, `clamp(2rem, 1.25rem + 3vw, 3.5rem)` (56 / 32 px), interlinea 1,18 |
| Parole accentate | Silk Serif Medium nella stessa frase | — | Playfair 500 (mai oro) |
| Citazione | Silk Serif Light 50 / 25–30 px | Georgia corsivo 1,2–2 rem | Playfair 300, `clamp(1.6rem, 1.1rem + 2.2vw, 3.125rem)` |
| Titolo di scheda | Silk Serif 26–35 px | Georgia 2,1–3,5 rem | Playfair 300, `clamp(1.5rem, 1.1rem + 1.2vw, 2.2rem)` |
| Eyebrow / etichetta | Nunito 200–300, 18 / 14 px, spaziatura 1,8–2 px, minuscolo | 0,72–0,8 rem maiuscolo, spaziatura 4–5 px, oro | Jost 400 maiuscolo 0,8125 rem, spaziatura 0,3 em, `--gold-text` sul chiaro |
| Sottotitolo | Poppins/Nunito 200, 20 / 14 px, spaziatura 2 px | 1 rem | Jost 300, `clamp(1rem, 0.9rem + 0.45vw, 1.25rem)`, spaziatura 0,08 em |
| Testo | Poppins 300, 17–18 / 15 px, interlinea 1,6 | sistema (Inter non caricato) 1 rem, interlinea 1,85–1,9 | Jost 400, `clamp(0.975rem, 0.93rem + 0.2vw, 1.0625rem)`, interlinea 1,75 |

### Pulsanti, citazioni, fotografia

| Elemento | Riferimento | Sito oggi | Decisione |
|---|---|---|---|
| Pulsante | contorno 1–2 px, angoli vivi, alto 48 px, largo 115–232 px, sans 200 18 px, minuscolo | contorno 1 px oro o bianco, ~44 px, 0,75 rem maiuscolo spaziatura 3 px | contorno 1 px nel colore del testo, angoli vivi, **min 48 px**, 0,75 rem maiuscolo spaziatura 0,2 em; oro solo su foto o scuro |
| Citazione | virgolette grandi sopra, serif 50 px centrato, firma sans | solo nella pagina Studio, corsivo su scuro | virgolette oro decorative, serif dritto, firma in sans maiuscolo piccolo |
| Foto a tutto schermo | 5 in Home, con titolo o citazione sopra | hero e invito del Portfolio | sì, con velo scuro `rgba(37, 40, 35, 0.45)` quando c'è testo |
| Fascia B/N | una, a tutta larghezza | foto B/N nella striscia del Portfolio | una per pagina al massimo |
| Movimento | dissolvenze e salite leggere, slideshow lenta | `reveal`, `zoom`, `fadeUp`, parallasse | restano i nostri preset (TASK-004 → `src/lib/motion.ts`) |

## 2. Palette e contrasti

La palette resta quella di `src/styles/index.css`. Contrasti calcolati con la formula WCAG 2.1.

| Colore | Su `#F4F5F0` chiaro | Su `#E8EAE3` | Su `#B8BDB0` salvia | Su `#A7AE9E` salvia piena | Su `#2F332D` scuro |
|---|---|---|---|---|---|
| Testo `#2B2A27` | 13,1 ✓ | 11,8 ✓ | 7,48 ✓ | 6,28 ✓ | — |
| Testo secondario `#5E6159` | 5,76 ✓ | 5,20 ✓ | 3,29 ✗ | 2,76 ✗ | — |
| Oro `#C9A84C` | 2,09 ✗ | 1,88 ✗ | 1,19 ✗ | 1,00 ✗ | 5,63 ✓ |
| **Oro per testo `#7D6218`** (nuovo) | 5,28 ✓ | 4,77 ✓ | 3,01 ✗ | 2,53 ✗ | — |
| Bianco | — | — | 1,92 ✗ | 2,28 ✗ | 12,9 ✓ |

Regole:

1. Sul chiaro il testo piccolo è antracite, grigio `#5E6159` o oro scuro `#7D6218`; l'oro chiaro solo per linee,
   cornici, lineette, virgolette decorative.
2. Sulla salvia **solo antracite** (anche eyebrow e pulsanti). Il testo secondario sulla salvia chiara è `#3F423C`
   (5,32:1 su `#B8BDB0`); sulla salvia piena no (4,47:1): lì tutto il testo è `#2B2A27`.
3. Sullo scuro e sulle foto velate: bianco per il testo, oro chiaro per eyebrow e dettagli.

## 3. Token — `src/styles/tokens.css`

I token qui sotto sono nel file `src/styles/tokens.css`, importato una volta da `src/styles/index.css`. Pagine e
componenti scrivono `var(--nome)`, mai il valore: per cambiare l'oro si cambia una riga. Il test
`src/styles/tokens.test.ts` legge il file e ricontrolla i contrasti promessi dall'ADR (`--gold-text` su
`--bg-primary` ≥ 4,5:1 e le altre coppie del §2).

Rispetto alla proposta, il file aggiunge:

- `--text-on-dark` (bianco) e `--text-on-dark-soft` (bianco all'82%) per testo su scuro e foto;
- `--weight-body` 400 e `--weight-light` 300; `--ls-uppercase` 0,02 em per i titoli maiuscoli; `--duration-hover` 0,3 s;
- `--gold-ink`, **l'oro per il testo che dipende dal fondo**, e due classi di contesto:

| Classe | Dove | `--gold-ink` | Testo |
|---|---|---|---|
| (nessuna) | fondo chiaro | `--gold-text` #7D6218 | come il contenitore |
| `.on-dark` | scuro, foto velate (la usano `FullBleedImage`, `CtaBand`, `PageHero` su foto; la hero della Home fa lo stesso in `home.css`) | `--gold` #C9A84C | bianco |
| `.on-sage` | salvia (la usano `SageBand` e `PageHero` senza foto) | `--text-primary`: sulla salvia niente oro | antracite |

Così un `<Eyebrow>` d'oro o il bordo del focus sono sempre leggibili, senza che chi scrive la pagina debba
ricordarsi quale oro usare. `SageBand` cambia anche `--text-secondary` (`#3F423C` sulla salvia chiara,
`#2B2A27` sulla salvia piena).

Proposta iniziale di TASK-003, ora nel file:

```css
:root {
    /* colori: quelli di oggi, più l'oro per il testo */
    --bg-primary: #F4F5F0;
    --bg-secondary: #E8EAE3;
    --bg-sage: #B8BDB0;
    --bg-sage-deep: #A7AE9E;
    --bg-dark: #2F332D;
    --bg-darkest: #252823;
    --text-primary: #2B2A27;
    --text-secondary: #5E6159;
    --text-on-sage-soft: #3F423C;
    --gold: #C9A84C;            /* decorazioni e testo su scuro */
    --gold-text: #7D6218;       /* testo oro su fondo chiaro (5,28:1) */
    --veil: rgba(37, 40, 35, 0.45);

    /* font: coppia B, scelta dall'operatore il 29 novembre 2026 */
    --font-display: 'Playfair Variable', 'Playfair', Georgia, serif;
    --font-sans: 'Jost Variable', 'Jost', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --weight-display: 300;
    --weight-accent: 500;

    /* scala */
    --fs-hero: clamp(3rem, 2rem + 5.5vw, 6.25rem);
    --fs-display: clamp(2.75rem, 1.5rem + 6.5vw, 7.5rem);
    --fs-name: clamp(2.5rem, 1.5rem + 3.6vw, 4.375rem);
    --fs-h2: clamp(2rem, 1.25rem + 3vw, 3.5rem);
    --fs-quote: clamp(1.6rem, 1.1rem + 2.2vw, 3.125rem);
    --fs-h3: clamp(1.5rem, 1.1rem + 1.2vw, 2.2rem);
    --fs-lead: clamp(1rem, 0.9rem + 0.45vw, 1.25rem);
    --fs-body: clamp(0.975rem, 0.93rem + 0.2vw, 1.0625rem);
    --fs-eyebrow: 0.8125rem;
    --fs-button: 0.75rem;
    --lh-display: 1.08;
    --lh-heading: 1.18;
    --lh-body: 1.75;
    --ls-eyebrow: 0.3em;
    --ls-button: 0.2em;
    --ls-lead: 0.08em;

    /* impianto */
    --container: 1200px;
    --gutter: clamp(1.5rem, 5vw, 3rem);
    --space-section: clamp(4.5rem, 10vw, 9rem);
    --header-h: 88px;
    --button-h: 48px;

    /* movimento: l'easing che oggi è copiato in ogni file */
    --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}
```

La pagina `/__specimen` (`src/dev/`) ha ancora le sue copie dei valori e scarica i candidati da Google Fonts solo in
sviluppo: è il documento della scelta, non il riferimento. Il riferimento è `tokens.css`.

## 4. Mappa delle sezioni, pagina per pagina

Colonne: **fondo** (chiaro, salvia, salvia piena, scuro, foto) · **componenti** di `src/components/ui/`
(TASK-004) · **foto** (candidati in [design/candidati-foto.jpg](design/candidati-foto.jpg), sezione 5) ·
**contenuti** (da `src/content/`, TASK-005: niente dati inventati) · **task**.
Una sezione senza contenuti reali **non si mostra**, oppure mostra `PlaceholderNotice` solo in sviluppo.

### Home `/`

| # | Sezione (dal riferimento) | Fondo | Componenti | Foto | Contenuti | Task |
|---|---|---|---|---|---|---|
| 0 | Intro con il logo | chiaro | `IntroSplash` (base) | — | logo | resta |
| 1 | Hero a scorrimento, titolo display, sottotitolo, pulsante | foto | `HeroSlideshow` (base), `DisplayHeading`, `Eyebrow`, `OutlineButton` | `hero/01–03` + candidati orizzontali; variante desktop a coppie verticali | titolo e sottotitolo di oggi | TASK-012 |
| 2 | Dichiarazione: eyebrow, titolo misto su tre righe, sottotitolo | chiaro | `Eyebrow`, `DisplayHeading` con accenti | — | dichiarazione dello studio (da chiedere) | TASK-012 |
| 3 | Fascia riviste | — | **omessa**: nessuna pubblicazione reale | — | — | — |
| 4 | Foto a tutto schermo con citazione | foto | `FullBleedImage`, `QuoteBlock` | candidato «terrazza al tramonto» | frase di Michele o citazione reale con consenso | TASK-012 |
| 5 | Foto a tutto schermo con titolo misto e «Verifica la disponibilità» | foto | `FullBleedImage`, `DisplayHeading`, `OutlineButton` → `/contatti` | candidato «scalone rosso» | testo breve | TASK-012 |
| 6 | Chi Sono su fascia salvia: nome grande, ruolo, testo, pulsante, ritratto | salvia | `SageBand`, `EditorialSplit` | `web/ritratto-michele.jpg` (base) | bio di oggi | TASK-012 |
| 7 | Citazione centrata | chiaro | `QuoteBlock` | — | citazione con attribuzione corretta | TASK-012 |
| 8 | Collage editoriale con parola enorme in trasparenza | chiaro | `EditorialSplit` (variante collage), `DisplayHeading` | candidati «abito sull'albero», «bottoni B/N», «abito alla finestra» | parola: «Campania» o altra | TASK-013 |
| 9 | Fascia in bianco e nero | foto | `FullBleedImage` | candidato «finestra con le tende, B/N» | — | TASK-013 |
| 10 | Dichiarazione di stile centrata | chiaro | `DisplayHeading` | — | lo stile in una frase (da chiedere) | TASK-013 |
| 11 | Evento in evidenza: luogo e titolo su foto, scheda con frecce | foto | `FullBleedImage`, scheda nuova | copertine da Supabase | progetti con `in_evidenza` e `luogo` (TASK-009) | TASK-013 |
| 12 | Collezioni su salvia: una scheda per categoria, titolo sopra la foto | salvia piena | `SageBand`, `DisplayHeading` maiuscolo, `OutlineButton` | Matrimoni: candidato «arco di verde»; Feste ed Eventi: di oggi | Matrimoni · Feste ed Eventi → `/categoria/:slug` (Video & Drone eliminata in TASK-005) | TASK-013 |
| 13 | Invito alla prenotazione su foto scura | foto scura | `CtaBand` | candidato «scala a chiocciola» | testo provvisorio; «date disponibili» solo se vero | TASK-014 |
| 14 | Foto con titolo e testimonianza su fascia scura | scuro | `FullBleedImage`, `QuoteBlock` | da scegliere con la testimonianza | solo testimonianze reali; altrimenti la sezione non c'è | TASK-014 |
| 15 | Ultimi lavori: 2 grandi + 3 piccole | chiaro | griglia nuova | copertine da Supabase | ultimi 5 progetti | TASK-014 |
| 16 | Testimonianza su salvia con foto | salvia | `SageBand`, `QuoteBlock` | come 14 | come 14 | TASK-014 |
| 17 | Invito finale su foto a tutto schermo | foto | `CtaBand` | candidato «arcate di verde con le statue» | → `/contatti` | TASK-014 |
| 18 | Footer: link, «Scrivimi», social, 6 foto, barra con copyright e privacy | scuro | `Footer` | 6 foto locali (TASK-006) | P.IVA e social solo se forniti | TASK-008 |

### Portfolio `/progetti`

Già vicino al riferimento: si tiene l'ordine di oggi e si aggiungono tre sezioni.

| # | Sezione | Fondo | Componenti | Foto | Contenuti | Task |
|---|---|---|---|---|---|---|
| 1 | Striscia di 5 verticali + fascia con tre frasi (base) | foto + salvia | `PhotoStrip` (base) | di oggi, oppure la nuova striscia candidata (B/N e colore alternati) | frasi da confermare | TASK-015 |
| 2 | Titolo «Racconti in evidenza» con eyebrow | chiaro | `Eyebrow`, `DisplayHeading` | — | — | TASK-015 |
| 3 | Barra «Vai a» | chiaro 2 | base | — | categorie | TASK-015 |
| 4 | Storie alternate: categoria, titolo grande, luogo, «Guarda la galleria» | chiaro | `EditorialSplit` | copertine da Supabase in copia web; le due storie nuove con copertine candidate | `luogo` (TASK-009) | TASK-015, TASK-016 |
| 5 | **Nuova**: striscia di 4 foto con titolo sotto | chiaro | griglia nuova | copertine | 4 storie o collezioni | TASK-015 |
| 6 | Catalogo su salvia (base) | salvia piena | `SageBand` | di oggi | **testo antracite, non bianco** | TASK-015 |
| 7 | **Nuova**: invito Instagram | chiaro | `CtaBand` (variante chiara) | 4–6 foto locali | solo con il profilo reale | TASK-015 |
| 8 | **Nuova**: citazione | chiaro | `QuoteBlock` | — | citazione reale | TASK-015 |
| 9 | Invito finale con parallasse (base, spostato in fondo) | foto | `CtaBand` + parallasse | `hero/02-sposa-terrazza.jpg` | «Raccontiamo insieme il vostro giorno» | TASK-015 |

### Storia di un matrimonio `/progetti/:id`

| # | Sezione | Fondo | Componenti | Foto | Contenuti | Task |
|---|---|---|---|---|---|---|
| 1 | Hero B/N a tutto schermo con titolo e introduzione | foto | `PageHero` | copertina del progetto (variante B/N se c'è) | titolo, luogo, data | TASK-016 |
| 2 | Crediti dell'evento | salvia | `SageBand` | — | luogo, organizzazione, fiori, abito, musica: solo i campi compilati | TASK-009, TASK-010, TASK-016 |
| 3 | Introduzione con invito accanto a una foto | chiaro | `EditorialSplit`, `OutlineButton` | una verticale del servizio | testo del progetto (non più fisso) | TASK-016 |
| 4 | Sequenza editoriale: coppie di verticali e orizzontali a tutta larghezza | chiaro | layout nuovo + lightbox | galleria del progetto, copie web, `loading="lazy"` | `alt` per ogni foto | TASK-016 |
| 5 | Invito | foto | `CtaBand` | una foto del servizio | → `/contatti` | TASK-016 |

Le prime due storie possono essere i reportage nuovi del 19 luglio (`photos/`) e del 14 giugno (`photos (1)/`),
**con il consenso degli sposi**.

### Chi Sono `/about`

| # | Sezione | Fondo | Componenti | Foto | Contenuti | Task |
|---|---|---|---|---|---|---|
| 1 | Hero B/N a tutto schermo con titolo e sottotitolo | foto | `PageHero` | Michele al lavoro (da chiedere) | — | TASK-018 |
| 2 | Bio a due colonne con foto | chiaro | `EditorialSplit` | ritratto (base) | bio | TASK-018 |
| 3 | Fascia riviste | — | **omessa** | — | — | — |
| 4 | Fascia salvia con foto e testo: l'approccio | salvia | `SageBand`, `EditorialSplit` | una verticale di dettaglio | valori di oggi, rivisti | TASK-018 |
| 5 | Manifesto su foto a tutto schermo | foto | `FullBleedImage`, `DisplayHeading` | un'orizzontale ampia | frase di stile (la stessa della Home 10 o un'altra) | TASK-018 |
| 6 | Sezioni personali alternate | chiaro | `EditorialSplit` | da chiedere | solo contenuti reali; i numeri solo se veri | TASK-018 |
| 7 | Invito | scuro o foto | `CtaBand` | — | → `/contatti` | TASK-018 |

### Lo Studio `/studio`

Il riferimento non ha una pagina «studio»: si costruisce con le **collezioni** della Home e del Portfolio.

| # | Sezione | Fondo | Componenti | Foto | Contenuti | Task |
|---|---|---|---|---|---|---|
| 1 | Titolo della pagina («I servizi») | salvia o foto | `PageHero` | facoltativa | — | TASK-019 |
| 2 | Servizi come collezioni: titolo sopra la foto, testo breve, pulsante | salvia piena | `SageBand`, schede, `OutlineButton` → `/categoria/:slug` | copertine delle categorie | servizi reali (TASK-005) | TASK-019 |
| 3 | Come lavoriamo | chiaro | `EditorialSplit` alternati | dettagli dei reportage | solo passaggi reali | TASK-019 |
| 4 | Citazione (base, oggi su scuro) | scuro | `QuoteBlock` | — | — | TASK-019 |
| 5 | Invito | foto | `CtaBand` | — | → `/contatti` | TASK-019 |

### FAQ `/faq` (nuova)

| # | Sezione | Fondo | Componenti | Foto | Contenuti | Task |
|---|---|---|---|---|---|---|
| 1 | Hero su salvia con invito «Chiedici qualsiasi cosa» | salvia | `PageHero` (variante salvia), `OutlineButton` | — | — | TASK-020 |
| 2 | Blocco editoriale foto + testo | chiaro | `EditorialSplit` | una verticale | breve introduzione | TASK-020 |
| 3 | Domande e risposte | chiaro | elenco con `<details>` | — | `src/content/faq.ts`; vuote → `PlaceholderNotice` | TASK-005, TASK-020 |
| 4 | Invito | foto | `CtaBand` | — | → `/contatti` | TASK-020 |

### Contatti `/contatti`

| # | Sezione | Fondo | Componenti | Foto | Contenuti | Task |
|---|---|---|---|---|---|---|
| 1 | Fascia salvia con titolo e sottotitolo (al posto della hero scura di oggi) | salvia | `PageHero` (variante salvia) | — | — | TASK-023 |
| 2 | Modulo a campi pieni `#E8EAE3`: nome, email, data, luogo, servizio, come ci hai conosciuto, messaggio, consenso | chiaro | modulo nuovo; invio pieno salvia con testo antracite | facoltativa a lato | etichette sempre visibili (oggi `#aaa`, 2,12:1) | TASK-023, TASK-025, TASK-026 |
| 3 | Recapiti diretti | chiaro | — | — | email, telefono, social solo se forniti; **nessun indirizzo** | TASK-005, TASK-023 |

## 5. Foto candidate dai reportage nuovi

Le cartelle `src/assets/photos/Galleria/` (19 luglio 2026, 669 scatti) e `src/assets/photos (1)/Galleria/`
(14 giugno 2026, 862 scatti) sono fuori da git. Alcuni nomi di file esistono in **entrambe** (per esempio
`DSC09897.jpg`): citare sempre la cartella. Anteprima di tutti i candidati: [candidati-foto.jpg](design/candidati-foto.jpg).
Le copie web le prepara TASK-006 con `scripts/ottimizza-foto.ps1`. **Prima di pubblicarle serve il consenso
degli sposi** (e dei genitori per i minori).

| Dove | File | Che cosa | Perché |
|---|---|---|---|
| Home 1 · hero | `photos (1)/Galleria/DSC09897.jpg` | bacio al tramonto sulla balaustra | luce calda, coppia a sinistra: il titolo resta leggibile al centro |
| Home 1 · hero | `photos (1)/Galleria/DSC00052.jpg` | sposi sotto il velo, controluce | stessa serie di `FotoPerHome/DSC00074` (già nella striscia): usarne una sola |
| Home 1 · hero | `photos (1)/Galleria/DSC08941.jpg` | velo al vento fra i cipressi | movimento, verdi che riprendono la salvia |
| Home 1 · coppie verticali | `photos (1)/Galleria/DSC09013.jpg` + `DSC09927.jpg` | arco di verde · bacio al tramonto | variante desktop della hero, come nel riferimento |
| Home 1 · coppie verticali | `photos (1)/Galleria/DSC08957.jpg` + `DSC09979.jpg` | velo · controluce sul viale | seconda coppia |
| Home 4 · citazione | `photos (1)/Galleria/DSC00097.jpg` | sposi piccoli sulla terrazza | molto spazio libero per il testo |
| Home 5 · titolo misto | `photos/Galleria/DSC01925.jpg` | scalone rosso simmetrico | composizione centrale, forte |
| Home 8 · collage | `photos/Galleria/DSC00149.jpg`, `photos/Galleria/DSC00251.jpg`, `photos (1)/Galleria/DSC06885.jpg` | abito sull'albero · bottoni B/N · abito alla finestra | dettagli, una orizzontale e due verticali |
| Home 9 · fascia B/N | `photos/Galleria/DSC01619.jpg` | finestra con le tende, B/N | orizzontale, grafica |
| Home 13 · invito su scuro | `photos/Galleria/DSC01965.jpg` | scala a chiocciola, ombra profonda | metà dell'inquadratura è scura: testo bianco leggibile |
| Home 17 · invito finale | `photos/Galleria/DSC02270.jpg` | arcate di verde con statue | calma, simmetrica |
| Portfolio 1 · striscia | `photos/Galleria/DSC01602.jpg`, `photos (1)/Galleria/DSC09937.jpg`, `photos (1)/Galleria/DSC07442.jpg`, `photos (1)/Galleria/DSC08968.jpg`, `photos/Galleria/DSC00545.jpg` | B/N, colore, B/N, colore, B/N | stessa alternanza della striscia di oggi; `DSC01602` è la versione verticale della fascia B/N: non usarle insieme |

## 6. Font — `src/styles/fonts.css`

Pacchetti Fontsource `@fontsource-variable/playfair` e `@fontsource-variable/jost` (5.3.0, licenza SIL OFL 1.1),
importati **una volta** in `src/main.tsx` attraverso `src/styles/fonts.css`. Il file dichiara solo i file
**latini** (che contengono anche à è é ì ò ù): Vite li copia in `dist/assets` e il sito li serve da sé, senza
chiamate a Google Fonts. Il CSS di Fontsource non si importa direttamente perché dichiarerebbe cinque alfabeti.

| File (woff2) | Peso | Quando si scarica |
|---|---|---|
| Playfair dritto, assi peso 300–900 + dimensione ottica 5–1200 | 107 kB | ogni pagina con un titolo |
| Jost dritto, asse peso 100–900 | 26 kB | ogni pagina |
| Playfair corsivo, solo asse peso | 62 kB | solo dove serve il corsivo (oggi i link e i messaggi del Portfolio) |

**Budget** (fissato qui, l'ADR non ne dava uno): ≤ 150 kB di font per la prima schermata. Home: 133 kB ✓;
Portfolio: 195 kB, ma il corsivo arriva dopo, sotto la striscia di foto. Il budget è rispettato, quindi si tiene
Playfair variabile con la dimensione ottica (la ragione della scelta) invece dei tagli statici 300 e 500.
Ripiego mentre il font arriva (`font-display: swap`): Georgia e il sans di sistema.

## 7. Movimento — `src/lib/motion.ts`

Un solo posto per i preset che prima erano copiati in Home, Projects e PhotoStrip. Si usano con l'hook, che
sceglie da solo la versione ridotta quando il sistema chiede «riduci animazioni»:

```tsx
const m = useMotionPresets();

<motion.div variants={m.group} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
    <motion.p variants={m.fadeUp}>Riga che sale</motion.p>
</motion.div>
```

| Preset | Pieno | Ridotto |
|---|---|---|
| `group` | figli a 0,12 s l'uno dall'altro | figli a 0,06 s |
| `fadeUp` | sale di 24 px e compare, 0,9 s | solo dissolvenza, 0,6 s |
| `reveal` | la foto si scopre dal basso (clip-path), 1,3 s | solo dissolvenza |
| `zoom` | la foto parte a 1,2× e torna a 1×, 1,8 s | ferma |
| `heroCaptionGroup` / `heroCaptionItem` | scritte della hero: salgono e si mettono a fuoco | solo dissolvenza |
| `lineGrow` | linea che si allunga da sinistra | solo dissolvenza |
| `frameIn` | cornice che arriva in diagonale | solo dissolvenza |

Altro: `stagger({ step, delay })` per un gruppo con tempi diversi, `EASE_OUT` (uguale a `--ease-out`) ed
`EASE_REVEAL`. **Restano attivi anche con «riduci animazioni»**, per scelte già fatte dall'operatore: lo zoom
lento e le lineette della hero (CSS), la parallasse di `FullBleedImage` (prima nell'invito del Portfolio) e
l'intro con il logo.

## 8. Componenti — `src/components/ui/`

Ogni componente ha il suo `.tsx` e il suo `.css` accanto, e si importa da un solo indirizzo:
`import { DisplayHeading, Eyebrow } from '../components/ui'`. Nessuno mette margini esterni: gli spazi li decide
la pagina con `className`. I componenti non si animano da soli (tranne quelli che hanno una foto o un blocco
intero): la pagina li avvolge in un `motion.div` con il preset che vuole.

| Componente | Props | Note |
|---|---|---|
| `DisplayHeading` | `level: 1 \| 2 \| 3`, `size: 'hero' \| 'section' \| 'statement'`, `children`, `uppercase?`, `align?: 'left' \| 'center'`, `id?`, `className?` | Playfair 300. Le parole in `<em>` diventano Playfair 500, dritte e mai in oro. `hero` = `--fs-hero`, `section` = `--fs-h2`, `statement` = `--fs-display` (le dichiarazioni grandi e i titoli maiuscoli di una o due parole). Il livello è la struttura, la misura è l'aspetto |
| `Eyebrow` | `children`, `tone?: 'gold' \| 'dark' \| 'light'`, `className?` | Jost maiuscolo 0,8125 rem, spaziatura 0,3 em. `gold` (predefinito) usa `--gold-ink`: giusto su ogni fondo |
| `OutlineButton` | `to` **oppure** `onClick`, `children`, `tone?: 'dark' \| 'light'`, `className?` | Con `to` è un link (React Router), con `onClick` un `<button type="button">`: TypeScript non accetta tutti e due. Alto 48 px, si riempie al passaggio (solo con un mouse), focus oro leggibile su quel fondo |
| `PageHero` | `eyebrow?`, `title`, `subtitle?`, `image?`, `imageAlt?`, `imagePosition?`, `height?: 'full' \| 'half'` | Il titolo è l'h1. Con `image`: foto con velo e testo bianco, scaricata subito. Senza: fascia salvia con testo antracite (le aperture di FAQ e Contatti) |
| `FullBleedImage` | `image`, `alt`, `height?: 'full' \| 'large' \| 'band'`, `overlay?`, `grayscale?`, `position?` | Parallasse leggera (±10%). Con `overlay` aggiunge il velo `--veil` e l'inchiostro chiaro. Foto in `loading="lazy"` |
| `QuoteBlock` | `quote`, `author?`, `tone?: 'light' \| 'dark' \| 'sage'` | `<figure>` + `<blockquote>` + `<figcaption>` (la firma, solo se c'è). Virgolette decorative nascoste allo screen reader; sulla salvia anche loro antracite |
| `SageBand` | `children`, `deep?`, `as?: 'section' \| 'div'`, `id?`, `labelledBy?`, `className?` | Fondo salvia (o salvia piena con `deep`), padding di sezione, tutto il testo antracite |
| `EditorialSplit` | `image`, `alt`, `reverse?`, `children`, `imageLink?: { to, label }`, `imagePosition?`, `onImageError?`, `as?: 'div' \| 'article' \| 'section'` | Testo 5 e foto 6 su 12; su telefono foto sopra. Il testo sale riga per riga, la foto si scopre con uno zoom |
| `CtaBand` | `eyebrow?`, `title`, `linkTo`, `linkLabel`, `image`, `imagePosition?` | Una `FullBleedImage` con eyebrow, titolo h2 `section` e pulsante chiaro. La sezione prende il nome dal titolo |
| `PlaceholderNotice` | `children`, `title?` | Riquadro tratteggiato «Contenuto da completare», **solo con `npm run dev`**: nella build pubblicata non c'è |

Esempi:

```tsx
// Titolo con parole accentate
<DisplayHeading level={2} size="section">
    Racconti visivi <em>eleganti</em> e senza tempo
</DisplayHeading>

// Collezioni su salvia piena, con titolo maiuscolo
<SageBand deep labelledBy="collezioni">
    <Eyebrow>Catalogo dei lavori</Eyebrow>
    <DisplayHeading id="collezioni" level={2} size="statement" uppercase>Matrimoni &amp; Eventi</DisplayHeading>
</SageBand>

// Foto a tutto schermo con citazione sopra
<FullBleedImage
    image={fotoTerrazza}
    alt="Gli sposi piccoli sulla terrazza al tramonto"
    height="full"
    overlay={<QuoteBlock tone="dark" quote="…frase vera, con il consenso…" author="Nome della coppia" />}
/>

// Invito finale
<CtaBand title={<>Raccontiamo insieme<br />il vostro giorno</>} linkTo="/contatti"
         linkLabel="Verifica la disponibilità" image={fotoInvito} />

// Una sezione senza contenuti reali
<PlaceholderNotice>Citazione di una coppia, con il consenso a pubblicarla</PlaceholderNotice>
```

**Dove sono già usati** (TASK-004): Home — hero (`Eyebrow`, `DisplayHeading`, `OutlineButton` chiaro), Chi Sono
(`Eyebrow`, `DisplayHeading`, `.text-body`, `.gold-rule`, `OutlineButton`); Portfolio — titolo (`Eyebrow`,
`DisplayHeading` hero), racconti (`EditorialSplit`), invito (`CtaBand`), catalogo (`SageBand` piena, `Eyebrow`,
`DisplayHeading` statement maiuscolo). Classi di testo comuni in `index.css`: `.text-lead` (sottotitolo),
`.text-body` (testo corrente), `.gold-rule` (linea d'oro).

## 9. Da decidere

- La variante della hero a coppie verticali: si prova in TASK-012, dopo i font.
- Quali candidati entrano davvero, dopo il consenso degli sposi.
