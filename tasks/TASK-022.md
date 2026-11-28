# TASK-022 — Rivedi i testi delle pagine e segna quelli da approvare

> Progetto: SitoStudioFotografico · Fase 5 — Chi Sono, Lo Studio, FAQ e Party Corner · Stato: OPEN · Priorità: MEDIUM
> Agente principale: Claude Tech Writer (Tech Writer)

## Obiettivo

I testi di Home, Chi Sono, Lo Studio, FAQ e Party Corner hanno il tono editoriale del riferimento in parole dello studio, senza promesse non verificabili; quelli da approvare sono marcati e raccolti in un elenco per Michele.

## Perché esiste

Il riferimento convince con frasi brevi e misurate; i testi attuali hanno formule generiche, e quelli scritti dagli agenti vanno approvati dal fotografo.

## Scope

Include: revisione di home.ts, about.ts, studio.ts, services.ts, faq.ts, party.ts; campo provisional; controllo che nessuna frase sia tradotta o parafrasata da vicino dal riferimento; docs/TESTI_DA_APPROVARE.md. Esclude inventare esperienze, premi, riviste o numeri.

## Come implementarla

1) Rileggi i testi: prima persona, frasi brevi, niente superlativi non verificabili. 2) Confronta con il riferimento e riscrivi ciò che gli somiglia troppo. 3) Marca provisional i testi nuovi o modificati. 4) Verifica che PlaceholderNotice compaia accanto a ognuno. 5) Scrivi docs/TESTI_DA_APPROVARE.md con testo, pagina e domanda per Michele.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_5.md`
- references/design-targets/robertopanciatici.md
- src/content/
- src/components/ui/PlaceholderNotice.tsx
- docs/TESTI_DA_APPROVARE.md

## Cartelle rilevanti

- src/content/
- docs/

## Contratti, API, schema interessati

- Testo di contenuto: { text: string, provisional?: boolean }

## Grafi rilevanti

—

## Test richiesti

- PlaceholderNotice compare accanto a ogni testo con provisional: true

## Debiti collegati

—

## Criteri di completamento

- docs/TESTI_DA_APPROVARE.md elenca tutti i testi provvisori
- Nessuna frase del riferimento, nemmeno tradotta

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-022-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-022 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-022-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-022.esito.md`](TASK-022.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

