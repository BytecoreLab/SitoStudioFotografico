# Esito — TASK-003 · Fissa la direzione visiva ispirata a robertopanciatici.com

> Agente: Claude UI/UX Designer (Claude Code, app desktop) · 29 novembre 2026 · HITL GUIDED, operatore non
> presente: lavoro in autonomia, **la scelta finale dei font resta all'operatore**.

## Che cosa è stato fatto

1. **Confronto riferimento ↔ base** misurato nel browser a 1440 × 900 e 375 × 812 (stili calcolati del
   riferimento; screenshot di TASK-001 per il sito): impianto, tipografia, pulsanti, citazioni, fotografia,
   palette. Tabelle in `docs/design-system.md` §1.
2. **Pagina di prova `/__specimen`**, solo in sviluppo: tre coppie di font liberi più «Oggi» (Georgia + font di
   sistema), applicate a hero su foto, titolo di sezione con parole accentate, Chi Sono su salvia, citazione,
   invito su foto, collezioni con titolo maiuscolo, scala tipografica, pulsanti sui quattro fondi, licenze. Un
   pannello in basso cambia coppia, peso dei titoli (300/400), parole accentate (peso/corsivo), hero
   maiuscolo, oro (parco/come oggi), pulsanti (neutri maiuscoli/neutri minuscoli/oro) e scrive la riga da
   incollare nell'ADR.
3. **ADR-001** `docs/adr/ADR-001-direzione-visiva.md`, stato **PROPOSTO**: che cosa si prende, che cosa resta,
   che cosa non si prende mai, font candidati con licenza, raccomandazione, regole d'uso di oro, salvia e
   pulsanti, conseguenze, e uno spazio «Scelta dell'operatore» da compilare.
4. **`docs/design-system.md`** prima versione: misure a confronto, palette con contrasti WCAG, token proposti
   per TASK-004, **mappa delle sezioni** di Home (18), Portfolio, Storia, Chi Sono, Lo Studio, FAQ, Contatti, e le
   foto candidate.
5. **Foto nuove** (`src/assets/photos/` e `photos (1)/`, richieste in chat dall'operatore): guardati i provini
   di tutti i 1 531 scatti (miniature generate in una cartella temporanea, originali non toccati) e scelti 25
   candidati per hero, coppie verticali, foto con citazione e con titolo, collage, fascia B/N, inviti e
   striscia d'apertura del Portfolio. Anteprima in `docs/design/candidati-foto.jpg`, elenco con cartella e
   nome in design-system §5.

## Scelta dell'operatore e raccomandazione

**ADR-001 approvato dall'operatore** in chat il 29 novembre 2026: coppia **B · Playfair + Jost** e, come
raccomandati, titoli 300, parole accentate più piene (Playfair 500), hero in minuscolo
naturale (maiuscolo solo per titoli di una o due parole), oro parco, pulsanti a contorno neutri e maiuscoli.
Alternativa: coppia A (Cormorant Garamond + Jost), più leggera ma meno leggibile nelle citazioni.

## Decisioni prese

- **Nunito e Poppins esclusi** anche se liberi: sono i font del riferimento, e la regola «mai font del
  riferimento» resta più semplice senza eccezioni. Al loro posto Jost (consigliato) o Mulish.
- **Gilda Display scartato**: un solo peso, niente corsivo, quindi niente parole accentate.
- **`--gold-text: #7D6218`** per il testo oro sul chiaro (5,28:1 su `#F4F5F0`, 4,77:1 su `#E8EAE3`); l'oro
  `#C9A84C` resta per decorazioni e testo su scuro (5,63:1).
- **Sulla salvia solo testo antracite**: il bianco arriva a 1,92:1 e 2,28:1. Qui ci si discosta apposta dal
  riferimento, che usa il bianco sulla salvia.
- **Pulsanti** alti almeno 48 px (come il riferimento, e area di tocco adeguata).
- **Google Fonts solo in sviluppo**: lo specimen li scarica per la prova; il sito userà Fontsource in locale
  (TASK-004).
- **Header completo in tutte le pagine**: inserito nell'ADR perché cambia una scelta di oggi; lo approva
  l'operatore con l'ADR.

## File toccati

| File | Stato |
|---|---|
| `src/App.tsx` | modificato: route `/__specimen` caricata con `lazy` solo se `import.meta.env.DEV` |
| `src/dev/Specimen.tsx` | nuovo |
| `src/dev/specimen.css` | nuovo |
| `scripts/verifica-specimen.mjs` | nuovo |
| `docs/adr/ADR-001-direzione-visiva.md` | nuovo |
| `docs/design-system.md` | nuovo |
| `docs/design/candidati-foto.jpg` | nuovo (356 kB, anteprima dei candidati) |
| `lessons/TASK-003.lezione.md` | nuovo |
| `tasks/TASK-003.md` | sezioni Esito e Note |
| `tasks/TASK-003.esito.md`, `tasks/TASK-003.diario.md` | questo file e il diario |

Nessun file di `references/` è stato modificato. Nessun file, testo, foto o font del riferimento è entrato nel
repository: le misure sono numeri, le foto dello specimen sono quelle del sito.

## Test eseguiti

| Test | Esito |
|---|---|
| La route `/__specimen` non è nella build di produzione — `node scripts/verifica-specimen.mjs` | ✓ nessuna traccia del percorso, del file `Specimen-*.js`/`.css` né di `fonts.googleapis.com` |
| Prova di controllo dello stesso script (build di sviluppo) | ✓ 6 segni trovati: il controllo non è cieco |
| Prova inversa: condizione `DEV` sostituita per un attimo con `true` | ✓ lo script fallisce (exit 1) e indica i file; `App.tsx` ripristinato |
| Licenze dei candidati libere e annotate nell'ADR | ✓ tutte SIL OFL 1.1 (tabella in ADR-001 §4) |
| `npx tsc -b` | ✓ |
| `npm run lint` | ✓ nessun errore né avviso |
| `npm run test` (Vitest di TASK-002, test di fumo delle route) | ✓ 8 test verdi con la nuova route |
| Specimen nel browser a 1440 e 375 px, quattro coppie | ✓ font caricati, nessun errore in console, nessuno scorrimento orizzontale, pannello funzionante |

## Reference seguite e scostamenti

- Seguiti: `references/design-targets/robertopanciatici.md` (design target) e `references/screenshots/`
  (contesto, da TASK-001).
- Scostamenti voluti dal riferimento: niente bianco sulla salvia (contrasto), eyebrow maiuscole piccole
  invece del sans grande minuscolo (identità di oggi), margine laterale di 24 px su telefono invece di ~38 px
  (più foto), niente font del riferimento, nemmeno quelli liberi.

## Cosa resta

- ADR-001 è **approvato** (29 novembre 2026): i criteri di completamento sono soddisfatti; la task la chiude
  l'operatore dopo la review in AI Company OS.
- TASK-004: token e font (Fontsource), poi i componenti `src/components/ui/`, partendo da design-system §3.
- TASK-006: copie web dei candidati scelti, **dopo il consenso degli sposi**.
- Se l'operatore lo vuole in CI: aggiungere `node scripts/verifica-specimen.mjs` a `package.json` e al workflow
  (non fatto qui per non toccare `package.json`, che TASK-002 stava modificando in parallelo).
- La pagina `/__specimen` si può cancellare (cartella `src/dev/` e quattro righe di `App.tsx`) quando i font
  sono installati.

## Chiusura

L'operatore ha fatto la review e ha chiuso la task il 29 novembre 2026, anche in AI Company OS. Commit
`e09d318` su `feature/aggiornamento-pagine`, pubblicato su GitHub e GitLab. I punti di «Cosa resta» passano
alle task indicate (TASK-004, TASK-006).
