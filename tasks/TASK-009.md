# TASK-009 — Estendi i dati dei progetti su Supabase con una migrazione

> Progetto: SitoStudioFotografico · Fase 2 — Cornice del sito e dati dei progetti · Stato: OPEN · Priorità: HIGH
> Agente principale: Claude Database Engineer (Database Engineer)

## Obiettivo

La tabella projects ha le colonne facoltative location, event_date, intro, credits, featured e sort_order con una migrazione additiva; src/services/projects.ts le espone tipizzate a tutte le pagine.

## Perché esiste

Il riferimento mostra luogo, crediti e progetti in evidenza: la Home, le storie e le categorie ne hanno bisogno, e oggi la tabella ha solo titolo, categoria, copertina, descrizione e galleria.

## Scope

Include: lettura e documentazione dello schema attuale di projects, profiles e del bucket progetti in supabase/SCHEMA.md; migrazione additiva con valori predefiniti; verifica delle policy esistenti; src/services/projects.ts con getProjects, getProject, getFeatured, getLatest, getByCategory e getSiblings; adozione in Projects, SingleProject e CategoryView senza cambiarne l'aspetto; ADR-003. Esclude i campi nel modulo admin, che arrivano nella task successiva.

## Come implementarla

1) Leggi lo schema dal progetto Supabase e scrivi SCHEMA.md. 2) Migrazione: location text, event_date date, intro text, credits jsonb default '[]', featured boolean default false, sort_order int default 0, indice su (featured, sort_order). 3) Applica dal pannello SQL o con la CLI e verifica che le righe esistenti restino valide. 4) Scrivi il servizio tipizzato. 5) Sostituisci le query dirette nelle pagine. 6) ADR-003-dati-dei-progetti.md.

## Software e tool necessari

- supabase
- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_2.md`
- supabase/SCHEMA.md
- supabase/migrations/
- src/services/supabaseClient.ts
- src/services/projects.ts
- src/pages/Projects.tsx
- src/pages/SingleProject.tsx
- src/pages/CategoryView.tsx
- docs/adr/ADR-003-dati-dei-progetti.md

## Cartelle rilevanti

- supabase/
- src/services/

## Contratti, API, schema interessati

- Project { id, title, category, cover_url, description, gallery_urls?, created_at, location?, event_date?, intro?, credits: Credit[], featured: boolean, sort_order: number }
- Credit { role: string, name: string }
- getFeatured(): Promise<Project[]>; getLatest(n): Promise<Project[]>; getSiblings(id): Promise<{ prev?: Project, next?: Project }>

## Grafi rilevanti

—

## Test richiesti

- Con il client mockato getFeatured filtra featured = true e ordina per sort_order
- Un progetto senza location né credits viene mappato con valori vuoti, senza errori
- Il test di fumo di /progetti resta verde

## Debiti collegati

—

## Criteri di completamento

- Migrazione applicata e committata
- Nessuna pagina interroga Supabase direttamente per i progetti
- ADR-003 scritto

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-009-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-009 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-009-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-009.esito.md`](TASK-009.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

