# TASK-007 — Rifai header e menu della Home sul modello del riferimento

> Progetto: SitoStudioFotografico · Fase 2 — Cornice del sito e dati dei progetti · Stato: DONE · Priorità: HIGH
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

In Home l'header è trasparente sopra la prima schermata e diventa una barra chiara fissa con logo, link e pulsante Contatti a contorno; da telefono un menu a tutta pagina mostra tutte le pagine. Nelle altre pagine l'header resta con il solo logo, per scelta dell'operatore.

## Perché esiste

L'header della Home deve seguire il riferimento. Fuori dalla Home si vede solo il logo ed è voluto (scelta dell'operatore confermata il 4 dicembre 2026, ADR-001 «Revisione»): lì si naviga dal footer (TASK-008) e dal logo, che porta alla Home.

## Scope

Include: docs/adr/ADR-002-navigazione.md che registra la scelta dell'operatore (navbar completa solo in Home, solo il logo nelle altre pagine) e le varianti dell'header della Home; navLinks unico (Home, Portfolio, Lo Studio, Chi Sono, FAQ, Party Corner, Contatti); in Home stato trasparente e stato fisso, icone social da siteConfig solo se presenti, menu a tutta pagina con Chiudi; aria-current; Logout e Dashboard per l'admin come oggi. Esclude i contenuti delle pagine e qualunque link o menu nell'header delle altre pagine.

## Come implementarla

1) Scrivi l'ADR con la scelta già presa (navbar completa solo in Home) e fai scegliere all'operatore le varianti dell'header della Home. 2) Estrai navLinks in src/content/navigation.ts. 3) In Home stato fisso con un sentinel e IntersectionObserver dopo la prima schermata, mantenendo il cambio di colore sulle zone data-nav-theme. 4) Menu a tutta pagina con focus trap, Esc e blocco dello scroll. 5) Pulsante Contatti come OutlineButton. 6) Aggiorna navbar.css con i token.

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

- Da / il menu si apre, mostra tutte le pagine e si chiude con Esc
- Su /about l'header mostra solo il logo: nessun link né pulsante del menu
- Il link della pagina corrente ha aria-current=page
- Il pulsante Contatti punta a /contatti
- Le icone social non compaiono quando siteConfig non ha i link

## Debiti collegati

—

## Criteri di completamento

- ADR-002 scritto con la scelta dell'operatore
- Header della Home come il riferimento e header con il solo logo nelle altre pagine pubbliche, a 1440 px e a 375 px

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-007-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-007 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-007-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

Scritti ADR-002 e `src/content/navigation.ts` (elenco unico `NavLink { label, path }`, già letto dal footer di TASK-008).
In Home l'header è trasparente sulla hero e diventa una barra chiara fissa (sentinel + IntersectionObserver), con link,
`aria-current`, «Contatti» come `OutlineButton` e icone social solo se presenti; sotto i 1100 px un menu a tutta pagina
con focus trap, Esc e scroll bloccato. Fuori dalla Home solo il logo, ora non fisso. 25 test nuovi, suite 255/255 verde;
verificato nel browser a 1440 e 375 px in una copia isolata (il dev server del progetto oggi non parte per lavori in
corso di altre sessioni). Varianti A2, B1 e soglia 1100 px **da confermare in review**.
**Chiusa dall'operatore il 6 dicembre 2026**, anche in AI Company OS. Esito completo: [TASK-007.esito.md](TASK-007.esito.md) · lezione: [TASK-007.lezione.md](../lessons/TASK-007.lezione.md).

## Note

- 4 dicembre 2026 — Scope rivisto: l'operatore ha confermato che la navbar assente fuori dalla Home è voluta.
  L'header completo resta solo in Home; nelle altre pagine solo il logo ([ADR-001](../docs/adr/ADR-001-direzione-visiva.md), *Revisione*).
- 4 dicembre 2026 — Decisioni dell'agente (l'operatore non poteva seguire), scritte in [ADR-002](../docs/adr/ADR-002-navigazione.md) §4:
  variante A2 (link già visibili sulla hero su schermo largo), B1 (menu a tutta pagina su fondo chiaro), soglia 1100 px.
- 4 dicembre 2026 — Fuori dalla Home il logo non è più fisso (`position: absolute`): fisso restava sopra al footer
  a 375 px (segnalazione della sessione di TASK-008). Una riga in `navbar.css` se l'operatore lo vuole di nuovo fisso.
- Debito: `/faq` è nei menu ma la pagina arriva con TASK-020 (fino ad allora pagina vuota, 404 con TASK-011).
- Debito: `npm run build` e il dev server oggi falliscono per `src/pages/AdminDashboard.tsx` (importa funzioni che
  `src/services/projects.ts` non esporta ancora), lavoro in corso di un'altra task: header da ricontrollare nel progetto vero.
- Da fare fuori scope: in `docs/design-system.md` §1 aggiungere il rimando ad ADR-002.
