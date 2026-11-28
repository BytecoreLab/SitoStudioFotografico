# TASK-023 — Rifai la pagina Contatti sul modello del riferimento

> Progetto: SitoStudioFotografico · Fase 6 — Contatti, qualità e rilascio · Stato: OPEN · Priorità: HIGH
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

/contatti apre con una fascia salvia, titolo e sottotitolo, e propone un modulo essenziale a campi pieni (nome, email, data e luogo dell'evento, servizio, come mi hai conosciuto, messaggio, consenso) con validazione chiara, servizio preselezionato da ?servizio= e stati di invio; i canali diretti compaiono solo se reali.

## Perché esiste

La pagina pubblica oggi un telefono, un'email, un indirizzo e orari di esempio, e il modulo dichiara 'Messaggio inviato!' senza inviare nulla.

## Scope

Include: SageBand d'apertura; modulo con label collegate; schema in src/lib/contactRequest.ts con Zod; honeypot e tempo minimo; stati idle, sending, sent ed error con aria-live; pulsante salvia pieno; canali da siteConfig solo se presenti; contact.css. Esclude il salvataggio, che arriva con la task di collegamento: per ora l'invio chiama un'interfaccia che risolve senza salvare.

## Come implementarla

1) Schema e tipo della richiesta. 2) Modulo con aria-invalid e aria-describedby, focus sul primo errore. 3) useSearchParams per il servizio. 4) Honeypot e tempo minimo. 5) Stati con regione aria-live. 6) Layout a una colonna, campi pieni come il riferimento.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_6.md`
- references/design-targets/robertopanciatici.md
- src/pages/Contact.tsx
- src/styles/contact.css
- src/lib/contactRequest.ts
- src/content/site.ts
- src/content/services.ts

## Cartelle rilevanti

- src/pages/
- src/lib/

## Contratti, API, schema interessati

- ContactRequest { name, email, phone?, serviceId, eventDate?, place?, source?, message, privacyAccepted: true }
- submitContactRequest(data: ContactRequest): Promise<void>

## Grafi rilevanti

—

## Test richiesti

- Inviare il modulo vuoto mostra gli errori e porta il focus sul primo campo
- /contatti?servizio=video preseleziona Video & Drone
- Con l'honeypot compilato l'invio viene scartato
- I campi vuoti di siteConfig non compaiono

## Debiti collegati

—

## Criteri di completamento

- Nessun dato di contatto di esempio
- Il modulo è usabile solo da tastiera

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-023-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-023 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-023-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-023.esito.md`](TASK-023.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

