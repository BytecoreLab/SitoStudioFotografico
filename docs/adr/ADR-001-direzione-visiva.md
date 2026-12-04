# ADR-001 — Direzione visiva: ispirata a robertopanciatici.com, costruita sulla base attuale

- **Stato**: APPROVATO dall'operatore il 29 novembre 2026 (coppia B e tutte le regole consigliate)
- **Data**: 29 novembre 2026
- **Task**: [TASK-003](../../tasks/TASK-003.md) · **Fase**: [PHASE 1](../phases/PHASE_1.md)
- **Prove**: pagina `/__specimen` (solo con `npm run dev`), [design-system.md](../design-system.md),
  [scheda del riferimento](../../references/design-targets/robertopanciatici.md)

## Contesto

L'operatore vuole un sito «molto ispirato» a robertopanciatici.com ma costruito sopra il design attuale. Senza
una regola scritta ogni agente interpreterebbe «ispirato» a modo suo: c'è chi copierebbe il template e chi non
cambierebbe niente. Il riferimento usa un serif commerciale (Silk Serif, nei tagli Extra Light, Light, Regular
e Medium) che non possiamo usare; il sito di oggi usa Georgia scritta pagina per pagina e dichiara Inter senza
caricarlo, quindi il testo esce in Segoe UI o Roboto a seconda del computer.

Misure del confronto in [design-system.md](../design-system.md#1-riferimento-e-base-a-confronto). In breve: il
riferimento ha 18 sezioni in Home e alterna fondo chiaro, fasce salvia, foto a tutto schermo e fasce scure;
titoli serif sottili da 55 a 120 px (30–55 px su telefono), testi sans leggeri, pulsanti a contorno alti 48 px.
La nostra Home finisce dopo Chi Sono; palette salvia e oro sono già quasi identiche.

## Decisione

### 1. Che cosa si prende dal riferimento

- **Struttura e ritmo**: ordine delle sezioni pagina per pagina (mappa in design-system.md), alternanza di
  fondo chiaro, fasce salvia piene, foto a tutto schermo e fasce scure; una sezione per schermata.
- **Scala tipografica**: serif molto grande e sottile per i titoli, sans leggero per eyebrow, sottotitoli e
  testi; titoli misti con alcune parole più piene.
- **Componenti come idea**: header trasparente sull'hero che diventa barra chiara fissa, pulsanti a contorno
  sottile, citazioni con virgolette grandi, collage editoriale, fascia in bianco e nero, crediti dell'evento su
  salvia nella storia di un matrimonio.

### 2. Che cosa resta della base

- **Palette** di `src/styles/index.css` (fondi verde salvia, antracite verde, salvia `#B8BDB0` e `#A7AE9E`).
- **Oro `#C9A84C`**, usato in modo più parco (regole al punto 5).
- **Logo**, **IntroSplash** e **HeroSlideshow** a scorrimento con lo zoom lento e le lineette d'oro.
- **PhotoStrip** e racconti alternati del Portfolio, preset di movimento (`reveal`, `zoom`, `fadeUp`).

### 3. Che cosa non si prende mai

Foto, video, testi, citazioni dei clienti, logo, nome, loghi di riviste e premi, file dei font, codice e
struttura HTML del template del riferimento. Nemmeno i suoi font liberi (Nunito e Poppins, usati per i testi
piccoli): restano fuori per tenere la regola semplice e non ricalcarne l'identità. Nessuna affermazione che per
lo studio non è vera (riviste, paesi, «posti limitati»).

### 4. Font

Tre coppie candidate, tutte con licenza libera, provate in `/__specimen` su hero, titolo di sezione,
citazione, fascia salvia e pulsanti, a 1440 e 375 px:

| Coppia | Serif (titoli) | Sans (testi) | Carattere |
|---|---|---|---|
| A · Classica leggera | Cormorant Garamond 300–600, corsivo | Jost | la più leggera e calda; x-height bassa, nei testi medi si legge meno |
| **B · Moderna ad alto contrasto** (scelta) | **Playfair** (2.0, variabile: peso 300–900, dimensione ottica 5–1200), corsivo | **Jost** | la più vicina al riferimento: aste finissime nei titoli enormi grazie alla dimensione ottica, x-height alta e leggibile nelle citazioni |
| C · Didone piena | Bodoni Moda 400–900, corsivo | Mulish | parte dal 400: niente titoli sottili, più carattere e meno leggerezza |

Scartato: **Gilda Display** (un solo peso, nessun corsivo: le parole accentate non si distinguono).

**Scelta dell'operatore (29 novembre 2026)**: coppia **B · Playfair + Jost**.

**Il resto, approvato come consigliato**: titoli **300**, parole accentate **più piene** (Playfair 500), hero in
**minuscolo naturale** (il maiuscolo solo per titoli di una o due parole, come «Matrimoni & Eventi»), oro
**parco**, pulsanti a contorno **neutri e maiuscoli** (il linguaggio di oggi, senza l'oro sul chiaro). Jost
richiama la scritta geometrica del logo e sostituisce sia Inter (mai caricato) sia Segoe UI.

**Ripiego**: Georgia per il serif, `system-ui` per il sans, finché il font non è arrivato (`font-display: swap`).

**Installazione** (TASK-004): in locale con Fontsource (pacchetti variabili di Playfair e Jost, solo
sottoinsieme latino), nessuna chiamata a Google Fonts nel sito pubblicato. La pagina `/__specimen` scarica i
candidati da Google Fonts solo in sviluppo e non entra nella build (`node scripts/verifica-specimen.mjs`).

> **Attuato** in TASK-004 (chiusa il 4 dicembre 2026): `@fontsource-variable/playfair` e `@fontsource-variable/jost`,
> dichiarati in `src/styles/fonts.css` con il solo sottoinsieme latino. Peso misurato: Playfair dritto con i due assi
> 107 kB, Jost 26 kB, corsivo (solo asse del peso) 62 kB caricato dove serve. Prima schermata 133 kB, dentro il
> budget di 150 kB: i tagli statici non servono. I file restano in `node_modules`, quindi il `LICENSE` non è copiato.

**Licenze**

| Font | Licenza | Uso commerciale e self-hosting |
|---|---|---|
| Playfair | SIL Open Font License 1.1 | sì, anche incorporato nel sito |
| Jost | SIL Open Font License 1.1 | sì |
| Cormorant Garamond | SIL Open Font License 1.1 | sì |
| Bodoni Moda | SIL Open Font License 1.1 | sì |
| Mulish | SIL Open Font License 1.1 | sì |
| Gilda Display (scartato) | SIL Open Font License 1.1 | sì |

La OFL permette uso, modifica e ridistribuzione, anche commerciale; vieta solo di vendere i font da soli e di
usare il nome riservato per una versione modificata. TASK-004 copia il file `LICENSE` del pacchetto Fontsource
accanto ai font, se li mette fuori da `node_modules`.

### 5. Regole d'uso che ne seguono

- **Oro**: `#C9A84C` (2,09:1 sul chiaro) solo per linee, lineette dell'hero, cornici, virgolette decorative,
  focus e testo **su fondo scuro** (5,63:1). Per il testo piccolo su fondo chiaro si usa `--gold-text #7D6218`
  (5,28:1 su `#F4F5F0`, 4,77:1 su `#E8EAE3`). Mai oro per le parole accentate dei titoli: l'accento è il peso.
- **Salvia**: le fasce salvia hanno sempre testo antracite `#2B2A27` (7,48:1 su `#B8BDB0`, 6,28:1 su `#A7AE9E`).
  Il bianco su salvia non si usa (1,92:1 e 2,28:1): questo cambia il catalogo del Portfolio di oggi.
  Il riferimento qui sbaglia: non lo seguiamo.
- **Pulsanti**: contorno 1 px nel colore del testo, angoli vivi, altezza minima 48 px, al passaggio si
  riempiono. Il pulsante d'oro resta solo su foto o fondo scuro.
- **Titoli**: serif sottile, interlinea 1,05–1,2, nessuna spaziatura negativa; maiuscolo solo per una o due
  parole. Testi in sans 400 con interlinea 1,75; eyebrow in sans maiuscolo piccolo con spaziatura ampia.
- **Header**: aderire al riferimento (barra chiara fissa dopo l'hero, link in tutte le pagine) cambia la scelta
  di oggi «navbar completa solo in Home»: con questo ADR l'operatore approva anche questo cambio (TASK-007).

## Conseguenze

- **Positive**: una sola regola per tutti gli agenti; tipografia uguale su ogni computer; contrasti AA su
  tutti i fondi; l'identità di oggi (palette, oro, logo, intro, hero) resta riconoscibile.
- **Da pagare**:
  - Home e Portfolio cambiano aspetto quando TASK-004 installa i font: si confrontano con gli screenshot di
    `references/screenshots/` (criterio di review della fase).
  - Playfair variabile con due assi pesa più di un font statico: TASK-004 carica solo il latino e misura il
    peso; se supera il budget, usa i tagli statici 300 e 500.
  - Testo bianco su salvia e oro sul chiaro, oggi presenti in Portfolio, Chi Sono e Contatti, vanno corretti
    nelle task delle pagine.
- **Rischi**: scivolare nella copia. Ogni review controlla che nel repository non ci siano file, testi o foto
  del riferimento e che le sezioni prese «come idea» abbiano contenuti nostri.

## Scelta dell'operatore

Data dall'operatore in chat il 29 novembre 2026, dopo la proposta di `/__specimen`:

- Coppia di font: **B · Playfair + Jost**
- Peso dei titoli: **300**
- Parole accentate: **più piene** (Playfair 500), mai in oro
- Hero in maiuscolo: **no**; maiuscolo solo per titoli di una o due parole
- Oro: **parco**, con `--gold-text #7D6218` per il testo sul chiaro
- Pulsanti a contorno: **neutri e maiuscoli**; oro solo su foto o fondo scuro
- Header completo in tutte le pagine: **sì**, come il riferimento (TASK-007)
- Approvato da: l'operatore · data: 29 novembre 2026

Riga dello specimen: `B · Moderna ad alto contrasto · Playfair + Jost · titoli 300 · accento peso · hero normale · oro parco · pulsanti neutro`
