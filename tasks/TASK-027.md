# TASK-027 — Verifica accessibilità e prestazioni di tutte le pagine

> Progetto: SitoStudioFotografico · Fase 6 — Contatti, qualità e rilascio · Stato: OPEN · Priorità: HIGH
> Agente principale: LFM Test Engineer (Test Engineer)

## Obiettivo

Tutte le pagine pubbliche passano axe senza violazioni serie, rispettano prefers-reduced-motion, caricano immagini leggere e ottengono Lighthouse mobile ≥ 95 in Accessibilità.

## Perché esiste

Lo stile del riferimento è ricco di foto grandi, testo chiaro su foto e titoli sottili: serve una misura finale, con le correzioni, per non pagare l'eleganza in leggibilità e velocità.

## Scope

Include: contrasto del testo su foto e su salvia, del serif sottile ai corpi piccoli e dell'oro (--gold-text); focus visibile; testi alternativi; gerarchia dei titoli; reduced motion (compresa la parallasse del Portfolio, da confermare con l'operatore); lazy loading; peso di immagini, font e bundle; React.lazy per AdminDashboard e Login. Esclude il rifacimento delle pagine.

## Come implementarla

1) Lighthouse mobile e axe su ogni route; risultati in docs/QUALITY_REPORT.md. 2) Correggi i problemi trovati. 3) React.lazy per l'area riservata. 4) Controlla con npm run build il peso di chunk, font e immagini. 5) Ripeti le misure e annota prima e dopo.

## Software e tool necessari

- claude-code
- powershell

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_6.md`
- src/App.tsx
- src/styles/
- src/pages/
- src/lib/motion.ts
- docs/QUALITY_REPORT.md
- docs/design-system.md

## Cartelle rilevanti

- src/
- docs/

## Contratti, API, schema interessati

- Budget: nessuna immagine delle pagine pubbliche sopra i 600 KB; prima schermata della Home sotto 1 MB; Accessibilità Lighthouse mobile ≥ 95

## Grafi rilevanti

—

## Test richiesti

- Lighthouse Accessibilità ≥ 95 su ogni pagina pubblica
- Nessuna immagine sopra i 600 KB caricata dalle pagine pubbliche
- Con prefers-reduced-motion nessuna animazione di movimento parte allo scroll, salvo eccezioni approvate e scritte

## Debiti collegati

—

## Criteri di completamento

- docs/QUALITY_REPORT.md con misure prima e dopo
- AdminDashboard e Login in chunk separati

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-027-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-027 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-027-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-027.esito.md`](TASK-027.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

