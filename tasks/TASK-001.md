# TASK-001 — Metti al sicuro il lavoro in corso e scrivi l'audit delle pagine

> Progetto: SitoStudioFotografico · Fase 1 — Fondamenta e direzione visiva · Stato: OPEN · Priorità: HIGH
> Agente principale: Claude Code Engineer (Software Engineer)

## Obiettivo

Il lavoro attuale su Home, Portfolio, Navbar e Footer è committato su un branch dedicato; build e lint sono stati provati; docs/PAGES_AUDIT.md descrive per ogni route stato, problemi, sezione corrispondente del riferimento e dati da chiedere al cliente.

## Perché esiste

11 file modificati e diversi file nuovi non sono in git: ogni refactor successivo rischia di perderli. L'audit è la base di confronto di tutte le task.

## Scope

Include: controllo di .gitignore (video trailer, originali pesanti, .env.local); branch feature/aggiornamento-pagine; commit del lavoro attuale; npm run build e npm run lint; audit delle route con il confronto con references/design-targets/robertopanciatici.md; screenshot di riferimento del sito attuale. Esclude la correzione degli errori trovati.

## Come implementarla

1) git status e verifica che .gitignore escluda il video Trailer, eventuali originali sopra i 50 MB e .env.local. 2) git switch -c feature/aggiornamento-pagine. 3) Commit del lavoro attuale. 4) npm run build e npm run lint: annota errori e avvisi. 5) docs/PAGES_AUDIT.md: per ogni route stato, stili in linea, immagini esterne o pesanti, dati inventati, problemi di accessibilità, pagina corrispondente del riferimento, task del piano. 6) Screenshot di Home e Portfolio a 1440 px e 375 px in references/screenshots/.

## Software e tool necessari

- claude-code
- powershell
- github
- gitlab

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_1.md`
- .gitignore
- package.json
- src/App.tsx
- src/pages/
- references/design-targets/robertopanciatici.md
- docs/PAGES_AUDIT.md
- references/screenshots/

## Cartelle rilevanti

- src/
- docs/
- references/screenshots/

## Contratti, API, schema interessati

- Branch di lavoro feature/aggiornamento-pagine; il merge sul branch principale resta una decisione dell'operatore

## Grafi rilevanti

—

## Test richiesti

- npm run build eseguito e risultato annotato nell'audit
- npm run lint eseguito e risultato annotato nell'audit
- git status pulito dopo il commit, a parte i file ignorati

## Debiti collegati

—

## Criteri di completamento

- Il lavoro in corso è in un commit sul branch feature/aggiornamento-pagine
- Nessun file sopra i 50 MB tracciato da git
- docs/PAGES_AUDIT.md copre tutte le route di App.tsx e la futura /faq
- Screenshot di riferimento salvati in references/screenshots/

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-001-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-001 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-001-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-001.esito.md`](TASK-001.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note


- 2026-11-28 — Su richiesta diretta dell'operatore, fuori dal flusso della task: il lavoro in corso su Home,
  Portfolio, Navbar e Footer è stato committato **su `main`** (commit «Nuova Home e nuovo Portfolio…»), non sul
  branch `feature/aggiornamento-pagine` previsto. Prima è stata unita la PR #1 (CI su GitHub Actions), che
  corregge anche il lint di `StickyScrollSection.tsx`. Fuori dal commit, non tracciati: gli originali in
  `src/assets/FotoPerHome/` e `src/assets/hero-originali/` e l'immagine «Rosa e Bianco Moda Vendita Post
  Instagram (1)» (non usati dal codice). Restano da fare: audit delle pagine (`docs/PAGES_AUDIT.md`) e
  screenshot di riferimento; i branch di lavoro successivi partono da `main`.
