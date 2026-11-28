# TASK-019 — Rifai Lo Studio con i servizi come collezioni

> Progetto: SitoStudioFotografico · Fase 5 — Chi Sono, Lo Studio, FAQ e Party Corner · Stato: OPEN · Priorità: MEDIUM
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

/studio presenta i servizi come le collezioni del riferimento (foto, titolo sopra, link), il modo di lavorare in quattro passi, una citazione e l'invito verso /contatti con il servizio preselezionato.

## Perché esiste

È la pagina che spiega cosa si può chiedere: oggi è una griglia di testi con icone a carattere, senza foto.

## Scope

Include: PageHero; servizi da services.ts su SageBand come schede con foto; Come lavoro come lista ordinata con testi provvisori; QuoteBlock; CtaBand; studio.css. Esclude prezzi e pacchetti.

## Come implementarla

1) studio.css con i token. 2) ServiceCard con immagine 4:5 e titolo sovrapposto come le collezioni. 3) Link Richiedi informazioni a /contatti?servizio=<id>. 4) Come lavoro con numeri in serif display. 5) Rimuovi icone Unicode e stili in linea.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_5.md`
- references/design-targets/robertopanciatici.md
- src/pages/Studio.tsx
- src/styles/studio.css
- src/content/services.ts
- src/content/studio.ts
- docs/ASSETS.md

## Cartelle rilevanti

- src/pages/
- src/styles/

## Contratti, API, schema interessati

- Link di un servizio: /contatti?servizio=<Service.id>

## Grafi rilevanti

—

## Test richiesti

- Ogni servizio di services.ts compare con il suo titolo
- Il link di un servizio punta a /contatti?servizio=<id>
- La sezione Come lavoro è una lista ordinata con quattro voci

## Debiti collegati

—

## Criteri di completamento

- Nessuno stile in linea per titoli e pulsanti
- Foto solo da src/assets/web/

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-019-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-019 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-019-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-019.esito.md`](TASK-019.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

