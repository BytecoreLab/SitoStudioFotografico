# TASK-015 — Allinea il Portfolio al riferimento mantenendo la base attuale

> Progetto: SitoStudioFotografico · Fase 4 — Portfolio, storie e categorie · Stato: OPEN · Priorità: MEDIUM
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

/progetti mantiene PhotoStrip, barra Vai a, racconti alternati e catalogo, e adotta dal riferimento tipografia, etichetta categoria con luogo, link 'Guarda la storia →', griglia delle collezioni con 'vedi galleria', invito a Instagram, citazione e invito finale.

## Perché esiste

Il Portfolio è già vicino al riferimento: bastano interventi mirati per allinearlo alle altre pagine nuove.

## Scope

Include: DisplayHeading ed Eyebrow nei titoli; luogo dai campi nuovi; CategoryJump estratto in components/; invito a Instagram solo se il link esiste; QuoteBlock; CtaBand. Esclude il cambio della struttura di base.

## Come implementarla

1) Sostituisci gli stili dei titoli con i componenti. 2) Aggiungi il luogo ai racconti. 3) Estrai CategoryJump. 4) Aggiungi invito Instagram e citazione. 5) Confronta con gli screenshot prima e dopo.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_4.md`
- references/design-targets/robertopanciatici.md
- src/pages/Projects.tsx
- src/styles/portfolio.css
- src/components/PhotoStrip.tsx
- src/components/CategoryJump.tsx
- src/services/projects.ts
- references/screenshots/

## Cartelle rilevanti

- src/pages/
- src/components/

## Contratti, API, schema interessati

- CategoryJump: { current?: slug }

## Grafi rilevanti

—

## Test richiesti

- Un racconto mostra il luogo quando il progetto lo ha e nulla quando manca
- La barra CategoryJump collega le tre categorie
- L'invito Instagram non compare senza link in siteConfig

## Debiti collegati

—

## Criteri di completamento

- Struttura di base invariata, tipografia allineata
- Screenshot prima e dopo in references/screenshots/

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-015-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-015 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-015-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-015.esito.md`](TASK-015.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

