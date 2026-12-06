# TASK-010 — Aggiungi i campi nuovi dei progetti alla dashboard admin

> Progetto: SitoStudioFotografico · Fase 2 — Cornice del sito e dati dei progetti · Stato: DONE · Priorità: MEDIUM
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

Caricamento e modifica di un progetto hanno luogo, data, introduzione, editor dei crediti (righe ruolo/nome con aggiungi e rimuovi), «In evidenza in Home» e ordine; l'elenco mostra luogo, data e ordine e ha un interruttore «In evidenza» che salva subito. Tutte le scritture su `projects` della dashboard passano da `createProject` / `updateProject` / `deleteProject` in `src/services/projects.ts`, la lettura da `getProjects()`. 21 test nuovi; suite completa verde (329). Prima di usarla l'operatore deve applicare la migrazione di TASK-009; la prova manuale con `getFeatured` è descritta nell'esito. Lezione in `lessons/TASK-010.lezione.md`.

**Chiusa dall'operatore il 6 dicembre 2026**, anche in AI Company OS. Esito completo: [TASK-010.esito.md](TASK-010.esito.md)

## Note

- **Dipendenza**: senza la migrazione di TASK-009 applicata al database vero, «UPLOAD MASSIVO» e «SALVA DETTAGLI» falliscono (colonne mancanti). L'errore compare nella riga di stato.
- **Contratto**: `updateProject(id, patch: Partial<ProjectWrite>)` con `ProjectWrite = Omit<Project, 'id' | 'created_at'>`, non `Partial<Project>`: id e data di creazione non si scrivono.
- **Ordine dell'elenco**: con `getProjects()` l'elenco admin segue l'ordine del sito (sort_order, poi il più recente), non più solo la data di caricamento.
- **Notato, non fatto (fuori scope)**:
  - il caricamento dei file nello Storage (copertina, galleria, aggiunta in coda) non controlla l'errore di ogni upload: un file che fallisce lascia un indirizzo che non porta a nulla;
  - eliminando un progetto le sue foto restano nello Storage;
  - la scheda «Ospiti/Utenti» legge `profiles` direttamente e ignora gli errori;
  - il resto della dashboard (tab, titoli, pulsanti rossi, testi come «Errore tragico») non usa i token: da ristilare quando toccherà alla dashboard.
- **Coordinamento**: la sezione «Scritture (TASK-010)» di `projects.ts` è stata aggiunta dopo che la sessione di TASK-009 ha chiuso il file. Il mock condiviso `src/test/supabaseMock.ts` non è stato toccato.
- **TASK-011** ha aggiunto `<Seo>` ad AdminDashboard mentre questa task era in corso: i test della dashboard lo disegnano dentro un router (`renderWithRouter`).

