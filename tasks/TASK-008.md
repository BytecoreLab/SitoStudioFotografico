# TASK-008 — Rifai il footer con link, social e griglia di foto

> Progetto: SitoStudioFotografico · Fase 2 — Cornice del sito e dati dei progetti · Stato: OPEN · Priorità: MEDIUM
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

Il footer, come nel riferimento, ha la colonna dei link a tutte le pagine, un pulsante Scrivimi, le icone social, una griglia di sei foto con il link a Instagram e una barra scura con copyright, P.IVA se fornita, Cookie e Privacy.

## Perché esiste

Il footer attuale collega solo tre pagine e ha un link Admin Area visibile; il riferimento usa il footer come seconda navigazione e vetrina.

## Scope

Include: Footer.tsx e footer.css con i token; navLinks e siteConfig; sei foto locali da src/assets/web/; link Instagram solo se presente; link a /privacy e /cookie-policy; accesso all'area admin spostato in un punto discreto deciso con l'operatore. Esclude l'integrazione con l'API di Instagram.

## Come implementarla

1) Struttura a due colonne: link e pulsante a sinistra, griglia a destra; su telefono una colonna. 2) Logo come oggi. 3) Griglia di foto con loading lazy. 4) Barra inferiore scura. 5) Rimuovi gli stili in linea.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_2.md`
- references/design-targets/robertopanciatici.md
- src/components/Footer.tsx
- src/styles/footer.css
- src/content/navigation.ts
- src/content/site.ts
- docs/ASSETS.md

## Cartelle rilevanti

- src/components/

## Contratti, API, schema interessati

- Footer legge navLinks e siteConfig; non ha props

## Grafi rilevanti

—

## Test richiesti

- Il footer contiene i link a tutte le pagine pubbliche e a /privacy e /cookie-policy
- La P.IVA e il link Instagram non compaiono quando i campi sono vuoti
- Le foto della griglia hanno testo alternativo

## Debiti collegati

—

## Criteri di completamento

- Nessuno stile in linea nel footer
- Footer corretto a 375 px

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-008-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-008 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-008-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-008.esito.md`](TASK-008.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

