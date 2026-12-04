# Esito — TASK-006 · Copie web delle foto per le sezioni nuove

> Eseguita da Claude Code in autonomia il 2026-11-29 (l'operatore non poteva seguire). Da rivedere e chiudere
> dall'operatore.

## Cosa ho fatto

1. **Elenco dei candidati** con dimensioni e peso: FotoPerHome, hero-originali, cartella WeTransfer, cover e
   schermate PNG, più un campione dei due reportage (`photos/`, 669 scatti; `photos (1)/`, 862 scatti).
2. **Scelta per sezione**, seguendo la mappa e i candidati di `docs/design-system.md` (sezioni 4 e 5). Dove il
   design system non indicava una foto (footer, Lo Studio, FAQ, Contatti, Chi Sono 4 e 5, Party Corner) ho
   scelto io, preferendo gli originali WeTransfer (in git, già consegnati per il sito) e i dettagli senza volti.
3. **36 copie nuove** in `src/assets/web/` con `scripts/ottimizza-foto.ps1`: 2200 px per le foto a tutto schermo,
   1400 px per le altre, 600 px per le miniature del footer. Tutte controllate a occhio su un provino.
4. **Due copie rifatte** perché sopra i 600 KB (fogliame fitto): `home-invito-finale.jpg` a qualità 65 (568 KB),
   `home-hero-coppia-1a-arco-verde.jpg` a 1800 px e qualità 70 (549 KB).
5. **`docs/ASSETS.md`**: regole, sigle delle cartelle, una tabella per pagina con sezione, copia, originale e peso,
   dimensioni e peso della copia, B/N, testo alternativo e note; foto scartate e perché; come aggiungerne una.
   Registra anche le copie già esistenti (`hero/01–03`, `web/galleria-1–5`, `web/ritratto-michele.jpg`).
6. **Test** `src/assets/assets.test.ts`.

## Decisioni prese (da confermare in review)

- **Scelta delle foto senza l'operatore**: la task chiedeva di concordarla; l'operatore non poteva seguire, quindi
  ho seguito i candidati del design system e, dove mancavano, ho scelto io. Tutto è annotato in `docs/ASSETS.md`:
  cambiare una foto vuol dire rifare una copia e una riga.
- **Le candidate della hero vanno in `web/`, non in `hero/`**: `Home.tsx` mostra da solo tutto ciò che è in
  `hero/`, quindi metterle lì avrebbe cambiato la Home oggi. Le sposta TASK-012.
- **Bianco e nero col filtro CSS** (`about-hero.jpg`); le foto consegnate già in B/N restano tali («originale»).
- **Footer a 600 px** invece di 1400: sono miniature presenti in ogni pagina (sei copie da 27–69 KB).
- **Scartate** `cover-drone.png` (paesaggio di provenienza incerta), le schermate `Immagine 2026-04-10 *.png`, le
  vecchie cover PNG e la grafica Instagram. Nessuna foto del sito di riferimento fra le copie.
- **Test con `node:fs`**: il file ha `/// <reference types="node" />` perché `tsconfig.app.json` carica solo i tipi
  di Vite; build e lint passano.

## File toccati

- `src/assets/web/` — 36 copie nuove (`home-*`, `footer-*`, `portfolio-striscia-*`, `about-*`, `studio-*`,
  `faq-*`, `contatti-*`, `party-*`)
- `docs/ASSETS.md` — nuovo
- `src/assets/assets.test.ts` — nuovo
- `tasks/TASK-006.md` (Esito, Note), `tasks/TASK-006.esito.md`, `tasks/TASK-006.diario.md`
- `lessons/TASK-006.lezione.md` — lezione di ripasso

Nessuna pagina modificata; nessun originale toccato.

## Test eseguiti

- `npm run test` → 2 file, **138 test passati** (130 del nuovo file: peso ≤ 600 KB per ognuna delle 42 copie in
  `web/`, ogni percorso del registro esiste, ogni copia ha la sua riga).
- Prova in rosso: un file finto da 700 KB non registrato in `web/` → 2 test falliti con il messaggio giusto; file
  tolto.
- `npm run lint` → pulito. `npm run build` → ok (resta l'avviso già noto sul bundle JS oltre 500 kB).

## Cosa resta

- **Consenso degli sposi** per le copie dai reportage del 19 luglio e del 14 giugno: sono pronte, non vanno online
  senza.
- ~~**Video & Drone**~~: non serve più, la categoria è stata eliminata dall'operatore in TASK-005 (registro aggiornato).
- **Feste ed Eventi**: la candidata è il ricevimento di un matrimonio; meglio una foto di festa vera.
- **Party Corner**: copia provvisoria finché non c'è il brief (TASK-021).
- **Da chiedere a Michele**: foto «al lavoro» per la hero di Chi Sono, foto per le sezioni personali (Chi Sono 6),
  foto per le testimonianze (Home 14/16).
- **`About.tsx` importa ancora l'originale da 14,7 MB**: `web/about-hero.jpg` è pronta, lo scambio è di TASK-018.
- L'originale di `hero/01-bacio.jpg` non è registrato: da ritrovare.
- Non committato: lo fa l'operatore dopo la review. In `git status` c'erano già `package.json` e
  `package-lock.json` modificati (font Fontsource, non di questa task).

## Chiusura

L'operatore ha fatto la review e ha chiuso la task il 4 dicembre 2026, anche in AI Company OS (Stato: DONE).
Le foto scelte in autonomia sono accettate così come sono registrate in `docs/ASSETS.md`. Alla chiusura il
registro è stato allineato a TASK-005: la riga Video & Drone non chiede più una foto. I punti di «Cosa resta»
passano alle task che usano le copie: TASK-012/013/014 (Home), TASK-008 (footer), TASK-015 (Portfolio),
TASK-018 (Chi Sono e scambio dell'originale da 14,7 MB in `About.tsx`), TASK-019/020/021/023 (Lo Studio, FAQ,
Party Corner, Contatti). Il consenso degli sposi resta la condizione per pubblicare le copie dei reportage.
