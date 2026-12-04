# Foto del sito — registro delle copie web

> Scritto in TASK-006. Ogni foto che una pagina mostra è una **copia web** in `src/assets/web/` o in
> `src/assets/hero/`, fatta con `scripts/ottimizza-foto.ps1` da un originale che resta dov'è.
> Le pagine importano foto **solo** da quelle due cartelle. Le copertine e le gallerie che l'admin
> carica su Supabase Storage e il video trailer non sono qui.

## Regole

- **Lato lungo**: 2200 px per le foto a tutto schermo (hero, fasce, inviti, manifesto), 1400 px per le
  altre, 600 px per le miniature del footer. Qualità JPEG 80, salvo dove la tabella dice altro.
- **Peso**: nessuna copia supera i **600 KB**. Lo controlla `src/assets/assets.test.ts` (`npm run test`).
- **Registro**: ogni copia ha qui la sua riga e ogni riga ha la sua copia sul disco (stesso test).
- **Bianco e nero**: dove la sezione lo chiede si usa il filtro CSS `filter: grayscale(1)` sulla copia a
  colori, non una seconda copia. Fanno eccezione le foto che il fotografo ha già consegnato in B/N
  (colonna *B/N*: «originale»).
- **Nomi**: `<pagina>-<sezione>-<che cosa>.jpg`, in minuscolo, senza spazi; la sezione è quella della mappa
  in [design-system.md](design-system.md#4-mappa-delle-sezioni-pagina-per-pagina).
- **Origine**: solo foto dello studio. Nessuna foto, testo o grafica del sito di riferimento.
- **Consenso**: le copie dai reportage del 19 luglio 2026 (`photos/`) e del 14 giugno 2026 (`photos (1)/`)
  si pubblicano **solo con il consenso degli sposi** (e dei genitori per i minori). Finché non c'è,
  sono pronte ma non vanno online.

Cartelle degli originali, abbreviate nella tabella:

| Sigla | Cartella | In git |
|---|---|---|
| `LUG` | `src/assets/photos/Galleria/` — reportage del 19 luglio 2026 | no (`.gitignore`) |
| `GIU` | `src/assets/photos (1)/Galleria/` — reportage del 14 giugno 2026 | no (`.gitignore`) |
| `WT` | `src/assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/` | sì |
| `FPH` | `src/assets/FotoPerHome/` | sì |
| `HO` | `src/assets/hero-originali/` | sì |

Alcuni nomi di file esistono in entrambi i reportage (per esempio `DSC09897.jpg`): conta la sigla.

## Copie per sezione

Colonne: **sezione** (pagina e numero della mappa) · **copia** · **originale** (peso) · **dimensioni** e
**peso** della copia · **B/N** · **testo alternativo** (`alt`) · **note**.

### Home `/`

| Sezione | Copia | Originale | Dimensioni | Peso | B/N | Testo alternativo | Note |
|---|---|---|---|---|---|---|---|
| 1 · hero (base) | `src/assets/hero/01-bacio.jpg` | non registrato (copia di TASK precedente) | 2200×1467 | 248 KB | — | Gli sposi si baciano all'aperto | già in uso; originale da ritrovare |
| 1 · hero (base) | `src/assets/hero/02-sposa-terrazza.jpg` | `HO/DSC03261.jpg.jpeg` (8382 KB) | 2200×1467 | 438 KB | — | La sposa sulla terrazza con il bouquet, la valle alle spalle | già in uso |
| 1 · hero (base) | `src/assets/hero/03-sposi-scalinata.jpg` | `HO/DSC08925-2.jpg.jpeg` (8469 KB) | 2200×1467 | 432 KB | — | Gli sposi scendono mano nella mano una scalinata bianca | già in uso |
| 1 · hero, candidata | `src/assets/web/home-hero-4-bacio-balaustra.jpg` | `GIU/DSC09897.jpg` (10604 KB) | 2200×1467 | 391 KB | — | Gli sposi si baciano accanto a una balaustra bianca, il sole al tramonto alle spalle | in `web/`, non in `hero/`: la cartella `hero/` entra da sola nella slideshow, la sposta TASK-012 |
| 1 · hero, candidata | `src/assets/web/home-hero-5-velo-cipressi.jpg` | `GIU/DSC08941.jpg` (6274 KB) | 2200×1467 | 399 KB | — | Il velo della sposa vola al vento sul viale dei cipressi | come sopra; `GIU/DSC00052` scartata: stessa serie di `FPH/DSC00074`, già nel Portfolio |
| 1 · coppie verticali 1 | `src/assets/web/home-hero-coppia-1a-arco-verde.jpg` | `GIU/DSC09013.jpg` (24060 KB) | 1200×1800 | 549 KB | — | Gli sposi in fondo a un lungo arco di siepi, sotto un lampadario sospeso | **1800 px, qualità 70**: a 2200 px pesava 733 KB anche a qualità 65 (fogliame fitto); per mezza larghezza di schermo bastano |
| 1 · coppie verticali 1 | `src/assets/web/home-hero-coppia-1b-bacio-tramonto.jpg` | `GIU/DSC09927.jpg` (12719 KB) | 1467×2200 | 313 KB | — | Lo sposo bacia la fronte della sposa al tramonto, accanto alla balaustra | variante desktop da provare in TASK-012 |
| 1 · coppie verticali 2 | `src/assets/web/home-hero-coppia-2a-velo.jpg` | `GIU/DSC08957.jpg` (9565 KB) | 1467×2200 | 285 KB | — | La sposa si volta sorridendo verso lo sposo mentre il velo si gonfia | |
| 1 · coppie verticali 2 | `src/assets/web/home-hero-coppia-2b-viale-controluce.jpg` | `GIU/DSC09979.jpg` (12402 KB) | 1467×2200 | 430 KB | — | Gli sposi di spalle camminano sotto un pergolato verso il sole | |
| 4 · foto con citazione | `src/assets/web/home-citazione-terrazza.jpg` | `GIU/DSC00097.jpg` (13444 KB) | 2200×1467 | 557 KB | — | Gli sposi, piccoli, sulla grande terrazza fra le siepi fiorite | molto cielo libero per il testo |
| 5 · titolo misto e «Verifica la disponibilità» | `src/assets/web/home-disponibilita-scalone.jpg` | `LUG/DSC01925.jpg` (3851 KB) | 2200×1467 | 185 KB | — | Gli sposi in cima a uno scalone con il tappeto rosso, sotto uno stemma | |
| 6 · Chi Sono su salvia | `src/assets/web/ritratto-michele.jpg` | probabilmente `WT/About/DSC05416.JPG` (14367 KB), ritaglio B/N | 1156×1600 | 131 KB | originale | Michele, fotografo dello studio, con la fotocamera in mano | già in uso nella Home |
| 8 · collage | `src/assets/web/home-collage-1-abito-albero.jpg` | `LUG/DSC00149.jpg` (8075 KB) | 1400×933 | 405 KB | — | La sposa guarda l'abito appeso al ramo di un grande albero | l'orizzontale del collage |
| 8 · collage | `src/assets/web/home-collage-2-bottoni-bn.jpg` | `LUG/DSC00251.jpg` (8317 KB) | 933×1400 | 174 KB | originale | Mani che chiudono i bottoni sulla schiena dell'abito | |
| 8 · collage | `src/assets/web/home-collage-3-abito-finestra.jpg` | `GIU/DSC06885.jpg` (4912 KB) | 933×1400 | 157 KB | — | La sposa in vestaglia sistema l'abito appeso alla finestra | |
| 9 · fascia B/N | `src/assets/web/home-fascia-bn.jpg` | `LUG/DSC01619.jpg` (3761 KB) | 2200×1466 | 253 KB | originale | Gli sposi abbracciati davanti a una portafinestra fra tende chiare | non usarla nella stessa pagina di `portfolio-striscia-1` (stessa scena) |
| 12 · collezione Matrimoni | `src/assets/web/home-collezione-matrimoni.jpg` | `GIU/DSC09013.jpg` (24060 KB) | 933×1400 | 422 KB | — | Gli sposi in fondo a un lungo arco di siepi | stesso scatto della coppia 1a: in Home se ne usa una |
| 12 · collezione Feste ed Eventi | `src/assets/web/home-collezione-feste.jpg` | `LUG/DSC02835.jpg` (19611 KB) | 933×1400 | 230 KB | — | Invitati ballano in sala sotto le luci colorate | **candidata**: è il ricevimento di un matrimonio, non una festa; meglio una foto di festa vera (oggi c'è solo la copertina su Supabase) |
| 12 · collezione Video & Drone | — | — | — | — | — | — | **non serve più**: la categoria è stata eliminata dall'operatore in TASK-005; in Home restano Matrimoni e Feste ed Eventi |
| 13 · invito su foto scura | `src/assets/web/home-invito-scuro.jpg` | `LUG/DSC01965.jpg` (5390 KB) | 2200×1466 | 236 KB | — | Lo scalone rosso visto dall'ombra della scala a chiocciola | metà scura per il testo bianco |
| 14 / 16 · testimonianze | — | — | — | — | — | — | **nessuna copia**: la foto si sceglie con la testimonianza reale (TASK-014) |
| 17 · invito finale | `src/assets/web/home-invito-finale.jpg` | `LUG/DSC02270.jpg` (9787 KB) | 2200×1467 | 568 KB | — | Gli sposi sotto arcate di verde fra due statue | **qualità 65**: a 80 pesava 772 KB |

### Footer (tutte le pagine)

Sezione 18 della Home: sei miniature. **600 px** di lato lungo: nel footer sono riquadri piccoli e
compaiono in ogni pagina, 1400 px peserebbero sei volte tanto senza differenza visibile.

| Sezione | Copia | Originale | Dimensioni | Peso | B/N | Testo alternativo | Note |
|---|---|---|---|---|---|---|---|
| 18 · footer | `src/assets/web/footer-1-sposa-pizzo.jpg` | `LUG/DSC00388.jpg` (11201 KB) | 400×600 | 32 KB | — | La sposa in abito di pizzo guarda fuori dalla finestra | |
| 18 · footer | `src/assets/web/footer-2-scarpa-bn.jpg` | `GIU/DSC07060.jpg` (8666 KB) | 400×600 | 32 KB | originale | La scarpa della sposa sul pavimento a scacchi | |
| 18 · footer | `src/assets/web/footer-3-sorriso-anello.jpg` | `GIU/DSC05953.jpg` (25602 KB) | 400×600 | 27 KB | — | La sposa sorride mentre infila un anello | |
| 18 · footer | `src/assets/web/footer-4-sposo-finestra-bn.jpg` | `LUG/9Z2A0032.jpg` (10612 KB) | 400×600 | 27 KB | originale | Lo sposo si prepara accanto alla finestra | |
| 18 · footer | `src/assets/web/footer-5-lampadari.jpg` | `GIU/DSC09170.jpg` (14650 KB) | 400×600 | 69 KB | — | Lampadari di cristallo sopra il tavolo degli sposi | |
| 18 · footer | `src/assets/web/footer-6-ulivi-bn.jpg` | `LUG/DSC00535.jpg` (5574 KB) | 400×600 | 53 KB | originale | La sposa di spalle solleva la gonna fra gli ulivi | |

### Portfolio `/progetti`

| Sezione | Copia | Originale | Dimensioni | Peso | B/N | Testo alternativo | Note |
|---|---|---|---|---|---|---|---|
| 1 · striscia (base) | `src/assets/web/galleria-1-in-braccio.jpg` | `FPH/DSC09056.jpg.jpeg` (4865 KB) | 1000×1500 | 336 KB | originale | Lo sposo tiene in braccio la sposa sul viale | già in uso |
| 1 · striscia (base) | `src/assets/web/galleria-2-velo-tramonto.jpg` | `FPH/DSC00074.jpg.jpeg` (2075 KB) | 1000×1500 | 129 KB | — | Gli sposi sotto il velo, in controluce al tramonto | già in uso |
| 1 · striscia (base) | `src/assets/web/galleria-3-mamma-sulla-porta.jpg` | `FPH/DSC07240.jpg.jpeg` (5373 KB) | 1500×1000 | 128 KB | originale | La madre guarda dalla porta la sposa che abbraccia il padre | già in uso |
| 1 · striscia (base) | `src/assets/web/galleria-4-abito-porta-rossa.jpg` | `FPH/DSC00121.jpg.jpeg` (5305 KB) | 1000×1500 | 371 KB | — | L'abito da sposa appeso a una vecchia porta rossa | già in uso |
| 1 · striscia (base) | `src/assets/web/galleria-5-papa-e-sposa.jpg` | `FPH/DSC07904.jpg.jpeg` (2323 KB) | 1000×1500 | 138 KB | originale | Il padre accompagna la sposa con il bouquet | già in uso |
| 1 · striscia nuova, candidata | `src/assets/web/portfolio-striscia-1-finestra-bn.jpg` | `LUG/DSC01602.jpg` (3823 KB) | 933×1400 | 171 KB | originale | Gli sposi abbracciati davanti a una portafinestra fra tende chiare | alternativa alla striscia di oggi: decide TASK-015 |
| 1 · striscia nuova, candidata | `src/assets/web/portfolio-striscia-2-scalinata-sole.jpg` | `GIU/DSC09937.jpg` (11661 KB) | 933×1400 | 192 KB | — | Gli sposi seduti su una scalinata nella luce del tramonto | |
| 1 · striscia nuova, candidata | `src/assets/web/portfolio-striscia-3-sposa-finestra-bn.jpg` | `GIU/DSC07442.jpg` (6454 KB) | 933×1400 | 167 KB | originale | La sposa alla finestra si sistema la spallina | |
| 1 · striscia nuova, candidata | `src/assets/web/portfolio-striscia-4-abbraccio-velo.jpg` | `GIU/DSC08968.jpg` (10584 KB) | 933×1400 | 125 KB | — | Gli sposi abbracciati e sorridenti, il velo al vento | |
| 1 · striscia nuova, candidata | `src/assets/web/portfolio-striscia-5-scarpa-bn.jpg` | `LUG/DSC00545.jpg` (12011 KB) | 933×1400 | 89 KB | originale | La sposa allaccia la scarpa, i polsini di piume | |
| 9 · invito finale | `src/assets/hero/02-sposa-terrazza.jpg` | vedi Home 1 | | | | | già registrata sopra |

Portfolio 5 (striscia di 4 copertine) e 4 (storie) usano le copertine di Supabase; Portfolio 7 (invito
Instagram) può riusare le miniature del footer, solo quando c'è il profilo reale.

### Chi Sono `/about`

| Sezione | Copia | Originale | Dimensioni | Peso | B/N | Testo alternativo | Note |
|---|---|---|---|---|---|---|---|
| 1 · hero B/N | `src/assets/web/about-hero.jpg` | `WT/About/DSC05416.JPG` (14367 KB) | 2200×1467 | 197 KB | CSS | Michele, fotografo dello studio, con la fotocamera in mano | **sostituisce l'originale da 14,7 MB** che `About.tsx` importa oggi; lo scambio lo fa TASK-018. «Michele al lavoro» resta da chiedere |
| 2 · bio | `src/assets/web/ritratto-michele.jpg` | vedi Home 6 | | | | | già registrata sopra |
| 4 · l'approccio su salvia | `src/assets/web/about-approccio-polsino.jpg` | `WT/ProgettoMatrimonio/DSC01830-Migliorato-NR-2.jpg` (4537 KB) | 933×1400 | 103 KB | originale | Lo sposo, controluce, si allaccia il polsino | |
| 5 · manifesto | `src/assets/web/about-manifesto-balcone.jpg` | `WT/Matrimoni/DSC03270-Migliorato-NR.jpg` (2461 KB) | 2200×1467 | 282 KB | — | Gli sposi ai due lati di una balconata, la città sullo sfondo | lo spazio fra i due regge il titolo; lo stesso scatto è anche in `WT/ProgettoMatrimonio/` |
| 6 · sezioni personali | — | — | — | — | — | — | **nessuna copia**: foto da chiedere a Michele |

### Lo Studio `/studio`

| Sezione | Copia | Originale | Dimensioni | Peso | B/N | Testo alternativo | Note |
|---|---|---|---|---|---|---|---|
| 1 · titolo | — | — | — | — | — | — | foto facoltativa: nessuna copia |
| 2 · servizi come collezioni | `src/assets/web/home-collezione-matrimoni.jpg`, `home-collezione-feste.jpg` | vedi Home 12 | | | | | stesse copie della Home |
| 3 · come lavoriamo | `src/assets/web/studio-1-cestino-fiori.jpg` | `GIU/AR506010.jpg` (11207 KB) | 1400×933 | 96 KB | — | Mani che reggono un cestino di fiori bianchi e rosa | dettagli senza volti: meno problemi di consenso |
| 3 · come lavoriamo | `src/assets/web/studio-2-mani-anello.jpg` | `GIU/DSC07465.jpg` (8832 KB) | 933×1400 | 131 KB | — | Le mani della sposa con l'anello, sull'abito di pizzo | |
| 3 · come lavoriamo | `src/assets/web/studio-3-menu.jpg` | `LUG/DSC02032.jpg` (9288 KB) | 1400×933 | 78 KB | — | Il menù del pranzo appoggiato sul piatto, fra le posate | |

### FAQ `/faq`

| Sezione | Copia | Originale | Dimensioni | Peso | B/N | Testo alternativo | Note |
|---|---|---|---|---|---|---|---|
| 2 · foto + testo | `src/assets/web/faq-sposa-preparativi.jpg` | `WT/ProgettoMatrimonio/DSC02398-Migliorato-NR.jpg` (3542 KB) | 933×1400 | 148 KB | — | La sposa seduta sul letto si allaccia le scarpe | |

### Contatti `/contatti`

| Sezione | Copia | Originale | Dimensioni | Peso | B/N | Testo alternativo | Note |
|---|---|---|---|---|---|---|---|
| 2 · foto a lato del modulo | `src/assets/web/contatti-sposi-giardino.jpg` | `WT/ProgettoMatrimonio/_DSC3828-Migliorato-NR.jpg` (6995 KB) | 933×1400 | 182 KB | — | Lo sposo solleva la sposa nel giardino della villa | facoltativa |

### Party Corner `/party`

| Sezione | Copia | Originale | Dimensioni | Peso | B/N | Testo alternativo | Note |
|---|---|---|---|---|---|---|---|
| da definire | `src/assets/web/party-provvisoria-ballo-bn.jpg` | `LUG/DSC02722.jpg` (7254 KB) | 933×1400 | 112 KB | originale | Gli sposi ballano nel fumo delle luci della festa | **provvisoria**: il brief del Party Corner non c'è ancora (TASK-021); la foto vera dipende da che cosa offre |

## Scartati e perché

| File | Perché |
|---|---|
| `src/assets/cover-drone.png` | paesaggio al tramonto di provenienza incerta, non uno scatto dello studio (e la categoria Video & Drone non c'è più) |
| `src/assets/cover-feste.png`, `cover-matrimoni.png` | vecchie copertine in PNG da 960 px, bassa risoluzione |
| `src/assets/Immagine 2026-04-10 *.png` (5) | schermate, non originali; probabilmente le stesse già su Supabase |
| `src/assets/Rosa e Bianco Moda Vendita Post Instagram (1).jpg.jpeg` | grafica Instagram, non una foto |
| `WT/Copertina/DSC03309.jpg`, `WT/Matrimoni/DSC03399.jpg`, `WT/Matrimoni/_DSC2798.jpg`, `WT/Feste ed Eventi/_DSC3781-Migliorato-NR.jpg` | buone e libere: riserva per le sezioni ancora vuote (Chi Sono 6, testimonianze). `_DSC3781` è un matrimonio, non una festa |
| `WT/Trailer/v&a trailer.mp4` | fuori scope (video) |

## Come si aggiunge una foto

```powershell
powershell -ExecutionPolicy Bypass -File scripts\ottimizza-foto.ps1 `
    -Sorgente "src\assets\photos\Galleria\DSC00000.jpg" `
    -Destinazione "src\assets\web\pagina-sezione-cosa.jpg" -LatoMax 1400
```

Poi aggiungi la riga qui sopra e lancia `npm run test`. Se la copia supera i 600 KB, rifalla con
`-Qualita 70` (o 65); se non basta, abbassa `-LatoMax`.
