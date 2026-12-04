# TASK-013 — Home: collage editoriale, fascia in bianco e nero, evento in evidenza e collezioni

> Progetto: SitoStudioFotografico · Fase 3 — Home editoriale · Stato: OPEN · Priorità: HIGH
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

La Home prosegue con il collage asimmetrico e la parola in trasparenza, una fascia in bianco e nero, la dichiarazione di stile, l'evento in evidenza con frecce precedente/successivo e le collezioni su salvia.

## Perché esiste

Sono le sezioni centrali del riferimento: mostrano il lavoro e portano a Portfolio e categorie.

## Scope

Include: EditorialCollage; BwBand; StyleStatement; FeaturedEvent con i progetti di getFeatured (sfondo, luogo, titolo, scheda verticale, frecce, link alla storia) e stato vuoto se nessun progetto è in evidenza; Collections su SageBand con le categorie di src/content/categories.ts (oggi Matrimoni e Feste ed Eventi; Video & Drone eliminata dall'operatore in TASK-005) verso /categoria/:slug. Esclude le sezioni finali.

## Come implementarla

1) EditorialCollage a griglia CSS con parola decorativa aria-hidden. 2) BwBand con FullBleedImage grayscale. 3) StyleStatement con DisplayHeading. 4) FeaturedEvent con stato locale dell'indice, frecce con aria-label e tastiera, immagini lazy tranne la prima. 5) Collections da categories.ts con titolo sopra la foto.

## Software e tool necessari

- claude-code
- supabase

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_3.md`
- references/design-targets/robertopanciatici.md
- docs/design-system.md
- src/pages/home/sections/
- src/services/projects.ts
- src/content/categories.ts
- src/content/home.ts
- docs/ASSETS.md

## Cartelle rilevanti

- src/pages/home/sections/

## Contratti, API, schema interessati

- FeaturedEvent legge getFeatured(); ogni scheda porta a /progetti/:id

## Grafi rilevanti

—

## Test richiesti

- Con due progetti in evidenza le frecce passano dall'uno all'altro e annunciano il cambio
- Senza progetti in evidenza la sezione FeaturedEvent non viene resa
- Una collezione per ogni voce di categories.ts, ciascuna verso /categoria/<slug> (oggi /categoria/matrimoni e /categoria/feste-ed-eventi)
- La parola decorativa del collage ha aria-hidden

## Debiti collegati

—

## Criteri di completamento

- Le sezioni centrali della mappa Home sono presenti
- Le foto fuori dalla prima schermata hanno loading lazy

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-013-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-013 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-013-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-013.esito.md`](TASK-013.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

