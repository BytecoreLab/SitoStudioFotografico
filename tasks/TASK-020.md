# TASK-020 — Crea la pagina FAQ

> Progetto: SitoStudioFotografico · Fase 5 — Chi Sono, Lo Studio, FAQ e Party Corner · Stato: OPEN · Priorità: MEDIUM
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

/faq, come nel riferimento, apre con una fascia salvia e l'invito a chiedere, prosegue con un blocco editoriale foto e testo e con le domande a fisarmonica, e chiude con un invito a Contatti.

## Perché esiste

Il riferimento usa le FAQ per rispondere ai dubbi prima del contatto; il sito non ha una pagina così e le domande frequenti oggi arrivano tutte per telefono o email.

## Scope

Include: route /faq in App.tsx; FAQ da faq.ts con le risposte di Michele o segnalate come provvisorie; accordion accessibile; EditorialSplit; CtaBand; faq.css; voce di menu, footer e sitemap. Esclude la ricerca fra le domande.

## Come implementarla

1) Route e pagina con Seo. 2) SageBand con DisplayHeading e OutlineButton verso /contatti. 3) EditorialSplit con una foto dello studio. 4) Accordion con details/summary stilizzati o button con aria-expanded e aria-controls. 5) Domande senza risposta approvata con PlaceholderNotice. 6) CtaBand finale.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_5.md`
- references/design-targets/robertopanciatici.md
- src/App.tsx
- src/pages/Faq.tsx
- src/styles/faq.css
- src/content/faq.ts
- src/content/navigation.ts
- public/sitemap.xml

## Cartelle rilevanti

- src/pages/
- src/content/

## Contratti, API, schema interessati

- FaqItem { id, question, answer?, provisional? }

## Grafi rilevanti

—

## Test richiesti

- Ogni domanda si apre e si chiude da tastiera e aggiorna aria-expanded
- Una domanda senza risposta approvata mostra PlaceholderNotice
- /faq compare nel menu e nel footer

## Debiti collegati

—

## Criteri di completamento

- Pagina raggiungibile da menu, footer e sitemap
- Nessuna risposta che impegna lo studio senza approvazione

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-020-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-020 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-020-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-020.esito.md`](TASK-020.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

