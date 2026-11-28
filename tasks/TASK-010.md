# TASK-010 — Aggiungi i campi nuovi dei progetti alla dashboard admin

> Progetto: SitoStudioFotografico · Fase 2 — Cornice del sito e dati dei progetti · Stato: OPEN · Priorità: MEDIUM
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

Nel caricamento e nella modifica di un progetto l'admin compila luogo, data, introduzione, crediti, «in evidenza» e ordine, e li vede nell'elenco.

## Perché esiste

Senza un modo semplice per compilarli, i campi nuovi resterebbero vuoti e la Home non avrebbe progetti in evidenza.

## Scope

Include: campi nuovi nei moduli upload e manage di AdminDashboard; editor dei crediti come lista di coppie ruolo/nome; interruttore in evidenza e ordine; uso di src/services/projects.ts per le scritture. Esclude il restyling del resto della dashboard.

## Come implementarla

1) Aggiungi i campi al modulo di caricamento. 2) Aggiungi i campi alla modifica di un progetto esistente. 3) Editor dei crediti con aggiungi e rimuovi riga. 4) Colonna in evidenza nell'elenco. 5) Funzioni di scrittura in projects.ts.

## Software e tool necessari

- claude-code
- supabase

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_2.md`
- src/pages/AdminDashboard.tsx
- src/services/projects.ts
- supabase/SCHEMA.md

## Cartelle rilevanti

- src/pages/

## Contratti, API, schema interessati

- updateProject(id, patch: Partial<Project>): Promise<void>

## Grafi rilevanti

—

## Test richiesti

- Con il client mockato, salvare un progetto con due crediti invia credits come array di due elementi
- L'interruttore in evidenza aggiorna featured

## Debiti collegati

—

## Criteri di completamento

- Prova manuale: un progetto messo in evidenza dalla dashboard torna da getFeatured
- I progetti esistenti si modificano senza perdere dati

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-010-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-010 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-010-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-010.esito.md`](TASK-010.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

