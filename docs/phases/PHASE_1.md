# PHASE 1 — Fondamenta e direzione visiva

> Progetto: SitoStudioFotografico · Stato: DONE · Approvazione: APPROVED

## Obiettivo

Il lavoro in corso è al sicuro in git e le pagine hanno un audit. La direzione visiva ispirata a robertopanciatici.com è decisa in un ADR approvato. Token, tipografia, preset di animazione, componenti e contenuti condivisi esistono e Home e Portfolio li usano senza perdere la base attuale. Vitest gira e le copie web delle foto sono pronte.

## Scope

Include: commit su un branch e audit; Vitest; ADR della direzione visiva con la scelta dei font; token, serif display e sans in self-hosting, motion.ts e componenti editoriali; siteConfig e contenuti tipizzati; copie web delle foto e docs/ASSETS.md. Esclude il rifacimento delle pagine.

## Prerequisiti

- Accesso al repository git (remoto principale GitHub BytecoreLab, copia su GitLab bytecore.lab-group)
- Node.js e npm installati; dipendenze presenti in node_modules
- references/design-targets/robertopanciatici.md letto
- Foto originali disponibili in src/assets e nella cartella WeTransfer

## Architettura rilevante

Il codice vive in . src/styles/tokens.css definisce palette, --gold e --gold-text (contrasto ≥ 4,5:1 su --bg-primary), --font-display, --font-sans, la scala tipografica e --ease-out. I font si installano con Fontsource. src/lib/motion.ts raccoglie le Variants oggi duplicate. src/components/ui/ contiene DisplayHeading, Eyebrow, OutlineButton, PageHero, FullBleedImage, QuoteBlock, SageBand, EditorialSplit, CtaBand e PlaceholderNotice, ciascuno con il suo CSS. src/content/ contiene site.ts, services.ts, categories.ts, testimonials.ts e faq.ts. references/design-targets/robertopanciatici.md è la scheda del riferimento.

## Strategia di implementazione

1) Mettere al sicuro lo stato attuale e scrivere l'audit con gli screenshot di riferimento. 2) Installare Vitest con un test di fumo per route. 3) Confrontare il riferimento con la base e far decidere all'operatore tipografia e regole in un ADR. 4) Tradurre la decisione in token e componenti, adottati da Home e Portfolio. 5) Spostare dati e testi in src/content senza dati inventati. 6) Preparare le copie web delle foto per tutte le sezioni nuove.

## Task della fase

| Codice | Titolo | Agente | Priorità |
|---|---|---|---|
| [TASK-001](../../tasks/TASK-001.md) | Metti al sicuro il lavoro in corso e scrivi l'audit delle pagine | Claude Code Engineer | HIGH |
| [TASK-002](../../tasks/TASK-002.md) | Installa Vitest e Testing Library con un test di fumo per route | LFM Test Engineer | HIGH |
| [TASK-003](../../tasks/TASK-003.md) | Fissa la direzione visiva ispirata a robertopanciatici.com | Claude UI/UX Designer | HIGH |
| [TASK-004](../../tasks/TASK-004.md) | Costruisci token, tipografia e componenti editoriali condivisi | Claude Frontend Engineer | HIGH |
| [TASK-005](../../tasks/TASK-005.md) | Raccogli dati e testi in src/content senza dati inventati | Claude Frontend Engineer | HIGH |
| [TASK-006](../../tasks/TASK-006.md) | Prepara le copie web delle foto per tutte le sezioni nuove | Claude Code Engineer | MEDIUM |

## Agenti coinvolti

- Software Engineer
- Test Engineer
- UI/UX Designer
- Frontend Engineer
- Learning Coach

## Software necessari

- claude-code
- powershell
- github
- gitlab
- webstorm

## File e contesto necessari

- `MASTER_PROMPT.md`
- `docs/IMPLEMENTATION_PLAN.md`
- i documenti delle task elencate sopra
- `references/` se la fase riguarda UI o grafica

## Debiti aperti

Nessuno registrato alla generazione.

## Rischi

- Il lavoro della nuova Home e del Portfolio non è committato: un errore durante il refactor lo farebbe perdere
- Ispirarsi molto al riferimento può scivolare nella copia: foto, testi, loghi e font del riferimento non si usano mai
- Il serif del riferimento è commerciale: serve un'alternativa libera, scelta dall'operatore su un campione
- L'oro #C9A84C sul fondo #F4F5F0 vale circa 2,1:1: va bene per linee e decorazioni, non per il testo piccolo
- Cambiare font cambia l'aspetto di Home e Portfolio: va fatto su decisione scritta e confrontato con gli screenshot

## Criteri di completamento

- Il lavoro attuale è in un commit sul branch feature/aggiornamento-pagine
- docs/adr/ADR-001-direzione-visiva.md approvato dall'operatore
- Home e Projects usano tokens.css, i font scelti, motion.ts e i componenti ui
- npm run test, npm run lint e npm run build passano
- docs/ASSETS.md elenca ogni foto delle sezioni nuove con originale, copia web e peso

## Criteri di review

- Screenshot di Home e Portfolio prima e dopo, su desktop e a 375 px: cambia solo ciò che l'ADR decide
- Nessun file, testo o immagine del sito di riferimento nel repository
- Nessun dato di contatto, numero o testimonianza inventati in src/content

## Chiusura

Fase chiusa il 4 dicembre 2026: TASK-001, 002, 003, 004, 005 e 006 chiuse dall'operatore dopo la review, anche in AI Company OS. Branch `feature/aggiornamento-pagine` con audit delle pagine, Vitest con i test di fumo delle route, ADR-001 approvato con design system, token e componenti editoriali, dati e testi in `src/content` e copie web delle foto registrate in `docs/ASSETS.md`. I punti rimasti aperti sono negli esiti delle task e nelle fasi successive.

## Prompt della fase

> Esegui la PHASE 1 seguendo `docs/phases/PHASE_1.md`: una task alla volta, nell'ordine, ciascuna col proprio file.
