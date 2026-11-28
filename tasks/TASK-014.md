# TASK-014 — Home: invito alla prenotazione, testimonianze, ultimi lavori e invito finale

> Progetto: SitoStudioFotografico · Fase 3 — Home editoriale · Stato: OPEN · Priorità: HIGH
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

La Home si chiude con l'invito alla prenotazione su foto scura, le testimonianze se esistono, gli ultimi cinque lavori in griglia 2 + 3 e l'invito finale su foto a tutto schermo; la pagina intera rispetta il budget di peso e di lunghezza.

## Perché esiste

Il riferimento chiude ogni scroll con inviti all'azione e prove sociali: è qui che una coppia decide di scrivere.

## Scope

Include: BookingCta con testi provvisori finché lo studio non conferma la disponibilità; Testimonials (scura e su salvia) solo con testimonianze reali; LatestWork con getLatest(5), categoria sopra e titolo sotto; FinalCta con CtaBand; verifica complessiva della Home. Esclude la fascia riviste, salvo pubblicazioni reali in press.ts.

## Come implementarla

1) BookingCta con FullBleedImage scura e OutlineButton verso /contatti. 2) Testimonials con QuoteBlock, resa solo se hasTestimonials. 3) LatestWork con griglia CSS a due righe. 4) FinalCta. 5) Misura peso e lunghezza, annota in docs/QUALITY_REPORT.md e riduci dove serve.

## Software e tool necessari

- claude-code
- supabase

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_3.md`
- references/design-targets/robertopanciatici.md
- src/pages/home/sections/
- src/services/projects.ts
- src/content/testimonials.ts
- src/content/press.ts
- src/content/home.ts
- docs/QUALITY_REPORT.md

## Cartelle rilevanti

- src/pages/home/sections/

## Contratti, API, schema interessati

- LatestWork legge getLatest(5); ogni scheda porta a /progetti/:id

## Grafi rilevanti

—

## Test richiesti

- Con testimonials vuoto la sezione Testimonials non viene resa
- LatestWork mostra al massimo cinque progetti, i più recenti
- Gli inviti puntano a /contatti

## Debiti collegati

—

## Criteri di completamento

- Tutte le sezioni della mappa Home presenti o motivatamente omesse
- Prima schermata sotto 1 MB, misura annotata

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-014-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-014 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-014-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-014.esito.md`](TASK-014.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

