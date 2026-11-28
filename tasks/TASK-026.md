# TASK-026 — Collega il modulo a Supabase e aggiungi la scheda Richieste

> Progetto: SitoStudioFotografico · Fase 6 — Contatti, qualità e rilascio · Stato: OPEN · Priorità: HIGH
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

Il modulo salva la richiesta in contact_requests e mostra successo o errore reali; la dashboard admin ha una scheda Richieste con elenco, dettaglio e cambio di stato.

## Perché esiste

Senza salvataggio le richieste si perdono; senza la scheda Richieste l'admin non le vede.

## Scope

Include: src/services/contactRequests.ts (invio, elenco, cambio di stato); invio dal modulo; scheda Richieste in AdminDashboard; contatore delle richieste nuove. Esclude il restyling del resto della dashboard.

## Come implementarla

1) submitContactRequest inserisce senza leggere la riga di ritorno, che anon non può vedere. 2) Errori in messaggi comprensibili, dati lasciati nel modulo. 3) Tab Richieste con elenco per data, dettaglio e select dello stato. 4) Contatore delle nuove. 5) Prova manuale completa.

## Software e tool necessari

- claude-code
- supabase

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_6.md`
- src/pages/Contact.tsx
- src/services/contactRequests.ts
- src/lib/contactRequest.ts
- src/pages/AdminDashboard.tsx
- docs/adr/ADR-004-richieste-contatto.md

## Cartelle rilevanti

- src/services/
- src/pages/

## Contratti, API, schema interessati

- submitContactRequest(data: ContactRequest): Promise<void>
- listContactRequests(): Promise<ContactRequestRow[]>
- updateContactRequestStatus(id, status: 'nuova' | 'letta' | 'archiviata'): Promise<void>

## Grafi rilevanti

—

## Test richiesti

- Con il client mockato un invio valido chiama insert su contact_requests con i campi mappati
- Un errore del client mostra lo stato di errore e lascia i dati nel modulo
- La scheda Richieste elenca le righe restituite dal mock

## Debiti collegati

—

## Criteri di completamento

- Prova manuale: una richiesta inviata da /contatti compare nella scheda Richieste
- Lo stato di una richiesta si cambia dalla dashboard

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-026-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-026 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-026-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-026.esito.md`](TASK-026.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

