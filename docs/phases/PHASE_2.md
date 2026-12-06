# PHASE 2 — Cornice del sito e dati dei progetti

> Progetto: SitoStudioFotografico · Stato: DONE · Approvazione: APPROVED

## Obiettivo

Header e menu seguono il riferimento in Home (nelle altre pagine l'header mostra solo il logo, per scelta) e il footer su tutte le pagine; ogni pagina ha titolo e descrizione e gli indirizzi sconosciuti portano a una 404; la tabella projects ha luogo, data, introduzione, crediti, «in evidenza» e ordine, modificabili dalla dashboard.

## Scope

Include: ADR e realizzazione della navigazione della Home (header trasparente che diventa barra fissa, menu a tutta pagina; nelle altre pagine solo il logo); footer con link, pulsante, social e griglia di foto; migrazione additiva di projects e servizio tipizzato; campi nuovi nella dashboard admin; componente Seo, index.html e pagina 404. Esclude il contenuto delle pagine.

## Prerequisiti

- Fase 1 completata e ADR-001 approvato
- Decisione dell'operatore sulla navigazione: presa il 4 dicembre 2026 (navbar completa solo in Home), da registrare in ADR-002
- Accesso al progetto Supabase con i permessi per modificare tabelle e policy

## Architettura rilevante

Navbar e Footer leggono un unico navLinks e siteConfig. L'header osserva le zone data-nav-theme come oggi; in Home diventa una barra chiara fissa dopo la prima schermata, nelle altre pagine mostra solo il logo. src/services/projects.ts espone getProjects, getProject, getFeatured, getLatest, getByCategory e getSiblings; le pagine non interrogano più Supabase direttamente. Le migrazioni stanno in supabase/migrations/. Seo usa i tag <title> e <meta> nativi di React 19.

## Strategia di implementazione

1) Header e menu, dopo l'ADR sulla navigazione. 2) Footer. 3) Migrazione di projects e src/services/projects.ts, base di Home, storie e categorie. 4) Campi nuovi nel modulo admin. 5) Seo, lingua, favicon e 404.

## Task della fase

| Codice | Titolo | Agente | Priorità |
|---|---|---|---|
| [TASK-007](../../tasks/TASK-007.md) | Rifai header e menu della Home sul modello del riferimento | Claude Frontend Engineer | HIGH |
| [TASK-008](../../tasks/TASK-008.md) | Rifai il footer con link, social e griglia di foto | Claude Frontend Engineer | MEDIUM |
| [TASK-009](../../tasks/TASK-009.md) | Estendi i dati dei progetti su Supabase con una migrazione | Claude Database Engineer | HIGH |
| [TASK-010](../../tasks/TASK-010.md) | Aggiungi i campi nuovi dei progetti alla dashboard admin | Claude Frontend Engineer | MEDIUM |
| [TASK-011](../../tasks/TASK-011.md) | Imposta metadati per pagina e la pagina 404 | Claude Frontend Engineer | MEDIUM |

## Agenti coinvolti

- Frontend Engineer
- Database Engineer
- UI/UX Designer
- Test Engineer
- Learning Coach

## Software necessari

- claude-code
- supabase

## File e contesto necessari

- `MASTER_PROMPT.md`
- `docs/IMPLEMENTATION_PLAN.md`
- i documenti delle task elencate sopra
- `references/` se la fase riguarda UI o grafica

## Debiti aperti

Nessuno registrato alla generazione.

## Rischi

- La navbar ridotta fuori dalla Home è voluta (scelta dell'operatore, confermata il 4 dicembre 2026): nessuna task aggiunge link o menu all'header delle altre pagine. Lì il footer è l'unica navigazione: una pagina che manca nei suoi link non si raggiunge
- Una migrazione non additiva su projects romperebbe Portfolio e dashboard già in uso
- I progetti già caricati non hanno luogo né crediti: le pagine devono funzionare con i campi vuoti
- La griglia Instagram non può leggere il profilo senza API: si usano foto locali con il link al profilo

## Criteri di completamento

- Da ogni pagina pubblica si raggiungono tutte le altre, anche da telefono: dal menu in Home, dal footer nelle altre pagine
- La migrazione di projects è applicata, versionata e documentata
- L'admin modifica luogo, data, introduzione, crediti, in evidenza e ordine di un progetto
- Ogni route ha titolo e descrizione; index.html ha lang='it'; una route inesistente mostra la 404

## Criteri di review

- Header della Home e footer affiancati a quelli del riferimento: stessa struttura, palette e logo nostri; fuori dalla Home l'header ha solo il logo
- Menu utilizzabile da tastiera, con focus visibile e chiusura con Esc
- Nessun progetto esistente si rompe con i campi nuovi vuoti

## Chiusura

Fase chiusa il 6 dicembre 2026: TASK-007, 008, 009, 010 e 011 chiuse dall'operatore dopo la review, anche in AI Company OS. Migrazione di `projects` applicata e verificata, ADR-002 e ADR-003 scritti. Suite completa verde (329 test), lint, tsc e build puliti. I debiti aperti (consenso delle foto del footer, dominio segnaposto in sitemap e robots, migrazione di base di Supabase, route di privacy, cookie e FAQ) sono negli esiti delle task e passano alle fasi successive.

## Prompt della fase

> Esegui la PHASE 2 seguendo `docs/phases/PHASE_2.md`: una task alla volta, nell'ordine, ciascuna col proprio file.
