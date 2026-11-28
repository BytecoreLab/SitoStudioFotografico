# TASK-016 — Rifai il dettaglio del progetto come storia editoriale

> Progetto: SitoStudioFotografico · Fase 4 — Portfolio, storie e categorie · Stato: OPEN · Priorità: HIGH
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

/progetti/:id apre con una hero in bianco e nero con titolo e introduzione, mostra i crediti dell'evento su fascia salvia, un'introduzione con l'invito a Contatti accanto a una foto, la sequenza editoriale delle foto con lightbox e il link alla storia successiva.

## Perché esiste

È la pagina dove la coppia guarda davvero il lavoro: oggi ha stili in linea, un carosello automatico e un testo fisso uguale per tutti i progetti.

## Scope

Include: PageHero con la copertina; crediti da project.credits su SageBand, resi solo se presenti; EditorialSplit con intro e OutlineButton verso /contatti; sequenza editoriale con proporzioni naturali, loading lazy e decoding async; lightbox esistente aperto sulla foto cliccata; precedente e successivo con getSiblings; NotFound per id inesistente; story.css. Esclude commenti e condivisione social.

## Come implementarla

1) story.css con i token. 2) Hero con titolo, luogo e intro. 3) Crediti come lista di definizioni. 4) Calcola le proporzioni delle foto al caricamento e componi coppie di verticali e orizzontali a tutta larghezza. 5) Lightbox con indice e testi alternativi. 6) Navigazione precedente/successivo e CtaBand.

## Software e tool necessari

- claude-code
- supabase

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_4.md`
- references/design-targets/robertopanciatici.md
- src/pages/SingleProject.tsx
- src/styles/story.css
- src/services/projects.ts
- src/pages/NotFound.tsx
- src/components/ui/

## Cartelle rilevanti

- src/pages/
- src/styles/

## Contratti, API, schema interessati

- Sequenza: foto con width/height naturali; due verticali consecutive formano una coppia, un'orizzontale va a tutta larghezza

## Grafi rilevanti

—

## Test richiesti

- Con un id inesistente la pagina mostra la 404
- Senza crediti la fascia crediti non viene resa
- Cliccare una foto apre il lightbox su quella foto
- La funzione di composizione della sequenza raggruppa due verticali in una coppia e lascia sola un'orizzontale

## Debiti collegati

—

## Criteri di completamento

- Nessuno stile in linea né onMouseOver
- Le foto oltre la prima schermata hanno loading lazy

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-016-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-016 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-016-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-016.esito.md`](TASK-016.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

