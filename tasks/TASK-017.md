# TASK-017 — Rifai le pagine di categoria come collezioni

> Progetto: SitoStudioFotografico · Fase 4 — Portfolio, storie e categorie · Stato: OPEN · Priorità: MEDIUM
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

Ogni categoria ha una hero con la sua foto, una breve introduzione e la griglia dei progetti con categoria, titolo, luogo e 'vedi galleria'; la barra CategoryJump è condivisa con il Portfolio; uno slug sconosciuto mostra la 404.

## Perché esiste

Le categorie sono il secondo ingresso al lavoro dopo il Portfolio e sono collegate dalle collezioni della Home: oggi sono una griglia con stili in linea.

## Scope

Include: PageHero con Category.cover; introduzione da categories.ts; griglia a schede come le collezioni del riferimento; stato vuoto con un invito a Contatti; category.css. Esclude filtri e ricerca.

## Come implementarla

1) categoryBySlug; se non esiste, NotFound. 2) getByCategory dal servizio. 3) Griglia con ProjectCard comune a Portfolio e Home. 4) CategoryJump con aria-current. 5) Stato vuoto.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_4.md`
- references/design-targets/robertopanciatici.md
- src/pages/CategoryView.tsx
- src/components/CategoryJump.tsx
- src/components/ProjectCard.tsx
- src/services/projects.ts
- src/content/categories.ts
- src/styles/category.css

## Cartelle rilevanti

- src/components/
- src/styles/

## Contratti, API, schema interessati

- ProjectCard: { project, size?: 'large' | 'small' }

## Grafi rilevanti

—

## Test richiesti

- /categoria/inesistente mostra la 404
- /categoria/matrimoni chiede i progetti con category = 'Matrimoni'
- La categoria corrente ha aria-current nella barra

## Debiti collegati

—

## Criteri di completamento

- Portfolio, Home e categorie usano lo stesso ProjectCard e lo stesso CategoryJump
- Nessuno stile in linea in CategoryView

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-017-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-017 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-017-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-017.esito.md`](TASK-017.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

