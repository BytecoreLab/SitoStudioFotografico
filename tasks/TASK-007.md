# TASK-007 — Rifai header e menu sul modello del riferimento

> Progetto: SitoStudioFotografico · Fase 2 — Cornice del sito e dati dei progetti · Stato: OPEN · Priorità: HIGH
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

Su ogni pagina l'header è trasparente sopra la prima schermata e diventa una barra chiara fissa con logo, link e pulsante Contatti a contorno; da telefono un menu a tutta pagina mostra tutte le pagine.

## Perché esiste

Fuori dalla Home oggi si vede solo il logo e da Chi Sono a Contatti si arriva solo dal footer; il riferimento ha una barra fissa su tutte le pagine.

## Scope

Include: docs/adr/ADR-002-navigazione.md con la scelta dell'operatore (barra fissa ovunque come il riferimento, oppure varianti); navLinks unico (Home, Portfolio, Lo Studio, Chi Sono, FAQ, Party Corner, Contatti); stato trasparente e stato fisso; icone social da siteConfig solo se presenti; menu a tutta pagina con Chiudi; aria-current; Logout e Dashboard per l'admin come oggi. Esclude i contenuti delle pagine.

## Come implementarla

1) Scrivi l'ADR con le alternative e falle scegliere all'operatore. 2) Estrai navLinks in src/content/navigation.ts. 3) Stato fisso con un sentinel e IntersectionObserver dopo la prima schermata, mantenendo il cambio di colore sulle zone data-nav-theme. 4) Menu a tutta pagina con focus trap, Esc e blocco dello scroll. 5) Pulsante Contatti come OutlineButton. 6) Aggiorna navbar.css con i token.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_2.md`
- references/design-targets/robertopanciatici.md
- docs/design-system.md
- src/components/Navbar.tsx
- src/styles/navbar.css
- src/content/navigation.ts
- src/content/site.ts
- docs/adr/ADR-002-navigazione.md

## Cartelle rilevanti

- src/components/
- docs/adr/

## Contratti, API, schema interessati

- NavLink { label, path }; navLinks condiviso da Navbar e Footer

## Grafi rilevanti

—

## Test richiesti

- Da /about il menu si apre, mostra tutte le pagine e si chiude con Esc
- Il link della pagina corrente ha aria-current=page
- Il pulsante Contatti punta a /contatti
- Le icone social non compaiono quando siteConfig non ha i link

## Debiti collegati

—

## Criteri di completamento

- ADR-002 scritto con la scelta dell'operatore
- Header coerente su tutte le pagine pubbliche, a 1440 px e a 375 px

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-007-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-007 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-007-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-007.esito.md`](TASK-007.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

