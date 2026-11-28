# TASK-021 — Realizza il Party Corner dal brief del cliente

> Progetto: SitoStudioFotografico · Fase 5 — Chi Sono, Lo Studio, FAQ e Party Corner · Stato: OPEN · Priorità: MEDIUM
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

/party presenta l'offerta Party Corner con hero, cosa include, foto reali di feste ed eventi e un invito a Contatti con il servizio preselezionato; finché il brief manca la pagina mostra una versione provvisoria segnalata.

## Perché esiste

Il Party Corner è nel menu, ma la pagina contiene solo un titolo.

## Scope

Include: raccolta del brief con l'operatore; content/party.ts; PageHero; sezioni dell'offerta con i componenti condivisi; galleria dei progetti Feste ed Eventi con getByCategory; CtaBand verso /contatti?servizio=party; party.css. Esclude prenotazioni e prezzi online.

## Come implementarla

1) Chiedi il brief all'operatore e annotalo in docs/PARTY_CORNER.md. 2) content/party.ts, provisional finché non è approvato. 3) Pagina con PageHero, sezioni e PlaceholderNotice dove serve. 4) Galleria Feste ed Eventi. 5) CtaBand.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_5.md`
- references/design-targets/robertopanciatici.md
- src/pages/PartyCorner.tsx
- src/content/party.ts
- src/content/services.ts
- src/services/projects.ts
- src/styles/party.css
- docs/PARTY_CORNER.md

## Cartelle rilevanti

- src/pages/
- src/content/

## Contratti, API, schema interessati

- Link della pagina: /contatti?servizio=party

## Grafi rilevanti

—

## Test richiesti

- La pagina ha un h1 e un link a /contatti?servizio=party
- Senza brief confermato compare PlaceholderNotice

## Debiti collegati

—

## Criteri di completamento

- Nessun contenuto inventato: approvato o segnalato come provvisorio
- docs/PARTY_CORNER.md riporta il brief

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-021-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-021 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-021-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-021.esito.md`](TASK-021.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

