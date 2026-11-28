# TASK-025 — Crea la tabella contact_requests con RLS su Supabase

> Progetto: SitoStudioFotografico · Fase 6 — Contatti, qualità e rilascio · Stato: OPEN · Priorità: HIGH
> Agente principale: Claude Database Engineer (Database Engineer)

## Obiettivo

Una migrazione SQL versionata crea contact_requests con vincoli, indice e policy RLS: insert per anon con i soli campi ammessi, lettura e cambio di stato solo per gli admin.

## Perché esiste

Il modulo deve salvare davvero, ma con la chiave anon nel browser le regole devono stare nel database.

## Scope

Include: migrazione in supabase/migrations/; colonne id, created_at, name, email, phone, service_id, event_date, place, source, message, privacy_accepted e status (nuova, letta, archiviata); CHECK su lunghezze e privacy_accepted = true; RLS con riconoscimento dell'admin da profiles.role; aggiornamento di SCHEMA.md; ADR. Esclude email ed Edge Functions.

## Come implementarla

1) Migrazione con tabella, vincoli e indice su created_at. 2) RLS: insert per anon e authenticated con WITH CHECK, select e update solo per admin. 3) Applica dal pannello SQL o con la CLI. 4) Verifica con la chiave anon: insert riuscito, select vuoto. 5) docs/adr/ADR-004-richieste-contatto.md con scelte e limiti.

## Software e tool necessari

- supabase
- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_6.md`
- supabase/migrations/
- supabase/SCHEMA.md
- src/components/ProtectedRoute.tsx
- docs/adr/ADR-004-richieste-contatto.md

## Cartelle rilevanti

- supabase/
- docs/adr/

## Contratti, API, schema interessati

- contact_requests(id uuid pk, created_at timestamptz, name text ≤ 120, email text ≤ 200, phone text ≤ 40 null, service_id text, event_date date null, place text ≤ 120 null, source text ≤ 120 null, message text ≤ 4000, privacy_accepted boolean = true, status text in ('nuova','letta','archiviata'))

## Grafi rilevanti

—

## Test richiesti

- Con la chiave anon un insert valido riesce
- Con la chiave anon un select non restituisce righe
- Un insert con privacy_accepted = false o con un messaggio troppo lungo è rifiutato

## Debiti collegati

—

## Criteri di completamento

- Migrazione applicata e committata
- ADR-004 scritto
- Policy verificate, con i risultati annotati nell'esito

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-025-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-025 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-025-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-025.esito.md`](TASK-025.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

