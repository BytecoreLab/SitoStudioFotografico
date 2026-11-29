# TASK-003 — Fissa la direzione visiva ispirata a robertopanciatici.com

> Progetto: SitoStudioFotografico · Fase 1 — Fondamenta e direzione visiva · Stato: CLOSED (29 novembre 2026, dopo la review dell'operatore) · Priorità: HIGH
> Agente principale: Claude UI/UX Designer (UI/UX Designer)

## Obiettivo

Un ADR approvato dall'operatore dice che cosa si prende dal riferimento, che cosa resta della base attuale e quali font liberi sostituiscono il serif del riferimento; docs/design-system.md mappa ogni pagina sulle sezioni del riferimento.

## Perché esiste

L'operatore vuole un sito molto ispirato al riferimento ma sopra il design attuale: senza una decisione scritta ogni agente interpreterebbe 'ispirato' a modo suo, fra il copiare e il non cambiare nulla.

## Scope

Include: confronto fra riferimento e sito attuale su palette, tipografia, ritmo delle sezioni, header, pulsanti, citazioni, fotografia; una pagina di prova solo in sviluppo con due o tre coppie di font liberi (es. Cormorant Garamond, Bodoni Moda, Gilda Display con Jost o Nunito) applicate a hero, titolo di sezione e citazione; scelta dell'operatore; ADR-001; prima versione di docs/design-system.md con la mappa pagina per pagina. Esclude l'implementazione dei componenti.

## Come implementarla

1) Rileggi references/design-targets/robertopanciatici.md e apri il sito nel browser a 1440 px e 375 px. 2) Annota in docs/design-system.md misure e proporzioni ricorrenti del riferimento accanto ai valori attuali. 3) Crea una route /__specimen visibile solo in sviluppo con le coppie di font candidate sui colori attuali. 4) Fai scegliere all'operatore font, peso dei titoli, uso dell'oro e dei pulsanti a contorno. 5) Scrivi docs/adr/ADR-001-direzione-visiva.md: si prende, si tiene, non si prende mai, font scelti e licenza. 6) Completa la mappa delle sezioni per Home, Portfolio, storia, Chi Sono, Lo Studio, FAQ, Contatti.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_1.md`
- references/design-targets/robertopanciatici.md
- references/screenshots/
- src/styles/index.css
- src/styles/home.css
- src/styles/portfolio.css
- docs/design-system.md
- docs/adr/ADR-001-direzione-visiva.md

## Cartelle rilevanti

- docs/adr/
- docs/

## Contratti, API, schema interessati

- Regola dell'ADR-001: dal riferimento struttura, ritmo e scala tipografica; dalla base palette, oro, logo, intro, hero a scorrimento; mai foto, testi, loghi, font o codice del riferimento

## Grafi rilevanti

—

## Test richiesti

- La route /__specimen non è presente nella build di produzione
- Le coppie di font candidate hanno licenza libera (SIL OFL o simile), annotata nell'ADR

## Debiti collegati

—

## Criteri di completamento

- ADR-001 scritto e approvato dall'operatore
- docs/design-system.md contiene la mappa delle sezioni per ogni pagina

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-003-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-003 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-003-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

Confronto misurato fra riferimento e sito (1440 e 375 px), pagina di prova `/__specimen` solo in sviluppo con
tre coppie di font liberi più «Oggi», ADR-001 **approvato** dall'operatore il 29 novembre 2026 (coppia B,
Playfair + Jost, SIL OFL 1.1, con le regole consigliate) e `docs/design-system.md` con token proposti, mappa delle sezioni di 7 pagine e 25 foto candidate
dai reportage nuovi. Test verdi: la route non è nella build (`node scripts/verifica-specimen.mjs`), lint,
typecheck, Vitest. Criteri di completamento soddisfatti. **Chiusa dall'operatore il 29 novembre 2026**, anche in AI Company OS. Dettagli in
[TASK-003.esito.md](TASK-003.esito.md).

## Note

- Contrasti: oggi il bianco su salvia (Portfolio, catalogo) e l'oro sul chiaro (eyebrow e link in Home,
  Portfolio, Chi Sono, Contatti) non arrivano a 4,5:1. ADR-001 dà le regole; le correzioni spettano alle task
  delle pagine.
- I nomi di alcuni file esistono in entrambe le cartelle di foto (es. `DSC09897.jpg`): citare sempre la cartella.
- `node scripts/verifica-specimen.mjs` non è ancora in `package.json` né nella CI: va aggiunto quando
  `package.json` non è in modifica da altre task.
- Le foto candidate si pubblicano solo con il consenso degli sposi (e dei genitori per i minori).

