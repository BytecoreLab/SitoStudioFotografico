# TASK-012 — Home: hero, dichiarazioni, foto a tutto schermo e Chi Sono su salvia

> Progetto: SitoStudioFotografico · Fase 3 — Home editoriale · Stato: OPEN · Priorità: HIGH
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

Dopo IntroSplash la hero mostra il titolo serif display maiuscolo; seguono la dichiarazione su tre righe, una foto a tutto schermo con citazione, una foto a tutto schermo con titolo misto e il pulsante Verifica la disponibilità, la sezione Chi Sono su fascia salvia piena e una citazione centrata.

## Perché esiste

Sono le prime sei sezioni del riferimento e quelle che definiscono il tono della Home: oggi la Home finisce dopo Chi Sono.

## Scope

Include: titolo della hero con DisplayHeading mantenendo didascalie e tempi della slideshow; variante a coppie di foto verticali su desktop solo se l'ADR-001 la approva; sezioni Statement, QuoteOverPhoto, HeadlineOverPhoto, AboutSage, CenteredQuote; testi in src/content/home.ts. Esclude le sezioni successive.

## Come implementarla

1) Sposta le sezioni in src/pages/home/sections/. 2) Aggiorna la tipografia della hero. 3) Statement con Eyebrow e DisplayHeading size statement. 4) QuoteOverPhoto e HeadlineOverPhoto con FullBleedImage. 5) Porta Chi Sono su SageBand mantenendo l'animazione della foto. 6) CenteredQuote con QuoteBlock.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_3.md`
- references/design-targets/robertopanciatici.md
- docs/design-system.md
- src/pages/Home.tsx
- src/components/HeroSlideshow.tsx
- src/components/IntroSplash.tsx
- src/pages/home/sections/
- src/content/home.ts
- src/styles/home.css

## Cartelle rilevanti

- src/pages/home/sections/

## Contratti, API, schema interessati

- Ogni sezione della Home è un componente senza props che legge i propri testi da content/home.ts

## Grafi rilevanti

—

## Test richiesti

- La Home ha un solo h1, nella hero
- Il pulsante della sezione HeadlineOverPhoto punta a /contatti
- L'intro compare solo al primo caricamento, come oggi

## Debiti collegati

—

## Criteri di completamento

- Le prime sei sezioni della mappa Home sono presenti
- Nessuna regressione su intro e slideshow

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-012-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-012 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-012-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-012.esito.md`](TASK-012.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

