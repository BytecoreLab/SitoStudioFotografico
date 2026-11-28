# TASK-028 — Scrivi i test end-to-end e prepara la build di rilascio

> Progetto: SitoStudioFotografico · Fase 6 — Contatti, qualità e rilascio · Stato: OPEN · Priorità: HIGH
> Agente principale: LFM Test Engineer (Test Engineer)

## Obiettivo

Playwright con axe percorre Home, Portfolio, una storia, FAQ e Contatti e invia una richiesta con Supabase intercettato; la build di produzione passa e docs/RELEASE.md spiega come pubblicarla e cosa verificare.

## Perché esiste

I test unitari non vedono scroll, header fisso, menu e navigazione reale: un percorso end-to-end protegge il sito dagli aggiornamenti futuri.

## Scope

Include: @playwright/test e @axe-core/playwright; percorsi principali su desktop e telefono; intercettazione delle chiamate a Supabase; npm run build e npm run preview; docs/RELEASE.md con variabili d'ambiente, rewrite SPA verso index.html e checklist. Esclude la scelta dell'hosting e il deploy in produzione.

## Come implementarla

1) npm i -D @playwright/test @axe-core/playwright e playwright.config.ts con progetti desktop e mobile, webServer su npm run preview. 2) e2e/navigazione.spec.ts: Home, menu, Portfolio, storia, FAQ, Contatti. 3) e2e/contatti.spec.ts: invio valido con page.route su Supabase. 4) e2e/a11y.spec.ts: axe su ogni pagina pubblica. 5) docs/RELEASE.md.

## Software e tool necessari

- claude-code
- powershell
- github

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_6.md`
- package.json
- playwright.config.ts
- e2e/navigazione.spec.ts
- e2e/contatti.spec.ts
- e2e/a11y.spec.ts
- docs/RELEASE.md

## Cartelle rilevanti

- e2e/
- docs/

## Contratti, API, schema interessati

- npm run test:e2e esegue Playwright sulla build di anteprima

## Grafi rilevanti

—

## Test richiesti

- e2e: dalla Home, tramite il menu, si apre il Portfolio, poi una storia, poi Contatti
- e2e: un invio valido mostra il successo con Supabase intercettato
- axe: nessuna violazione serious o critical su ogni pagina pubblica

## Debiti collegati

—

## Criteri di completamento

- npm run test:e2e verde su desktop e mobile
- docs/RELEASE.md scritto
- Build di produzione verificata con npm run preview

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-028-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-028 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-028-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-028.esito.md`](TASK-028.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

