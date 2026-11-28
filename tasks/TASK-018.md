# TASK-018 — Rifai Chi Sono sul modello della About del riferimento

> Progetto: SitoStudioFotografico · Fase 5 — Chi Sono, Lo Studio, FAQ e Party Corner · Stato: OPEN · Priorità: HIGH
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

/about apre con una hero in bianco e nero con titolo e sottotitolo di ruolo, prosegue con la bio a due colonne con foto, una fascia salvia con foto e testo, un manifesto su foto a tutto schermo, i valori e l'invito; i numeri compaiono solo se confermati.

## Perché esiste

La pagina usa due foto Unsplash che non sono di Michele, importa un originale da 14,7 MB e pubblica numeri non verificati.

## Scope

Include: PageHero grayscale; EditorialSplit per la bio; SageBand con foto e OutlineButton; FullBleedImage con il manifesto; valori; numeri da about.ts con confirmed; CtaBand; about.css. Esclude nuovi testi biografici non approvati.

## Come implementarla

1) about.ts con bio, manifesto, valori e stats { value, label, confirmed }. 2) Sostituisci le foto Unsplash e l'originale con le copie web. 3) Componi le sezioni con i componenti ui. 4) Griglia a una colonna sotto i 900 px. 5) Numeri solo se confermati.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_5.md`
- references/design-targets/robertopanciatici.md
- docs/design-system.md
- src/pages/About.tsx
- src/styles/about.css
- src/content/about.ts
- src/assets/web/
- docs/ASSETS.md

## Cartelle rilevanti

- src/pages/
- src/content/

## Contratti, API, schema interessati

- AboutStat { value: string, label: string, confirmed: boolean }

## Grafi rilevanti

—

## Test richiesti

- Con stats non confermate la sezione numeri non viene resa
- Nessuna immagine della pagina ha un src esterno
- La pagina ha un solo h1

## Debiti collegati

—

## Criteri di completamento

- Nessuna foto Unsplash né originale importato
- Layout corretto a 375 px

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-018-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-018 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-018-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-018.esito.md`](TASK-018.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

