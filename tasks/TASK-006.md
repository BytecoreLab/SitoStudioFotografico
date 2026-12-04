# TASK-006 — Prepara le copie web delle foto per tutte le sezioni nuove

> Progetto: SitoStudioFotografico · Fase 1 — Fondamenta e direzione visiva · Stato: DONE · Priorità: MEDIUM
> Agente principale: Claude Code Engineer (Software Engineer)

## Obiettivo

Ogni foto che useranno le sezioni nuove (hero, fasce a tutto schermo, collage, collezioni, Chi Sono, Lo Studio, FAQ, Contatti, Party Corner) esiste come copia web leggera, e docs/ASSETS.md registra originale, copia, dimensioni, peso, sezione e testo alternativo.

## Perché esiste

Il riferimento si regge su molte foto grandi: per restare leggeri servono copie preparate prima, come quelle della Home. About importa oggi un originale da 14,7 MB.

## Scope

Include: scelta delle foto con l'operatore fra FotoPerHome, la cartella WeTransfer e le cover, seguendo la mappa delle sezioni di docs/design-system.md; varianti in bianco e nero dove la sezione lo chiede; copie con scripts/ottimizza-foto.ps1 (2200 px per le foto a tutto schermo, 1400 px per le altre); docs/ASSETS.md. Esclude il video trailer e le foto che l'admin carica su Supabase Storage.

## Come implementarla

1) Elenca le foto candidate con dimensioni e peso. 2) Per ogni sezione della mappa concorda con l'operatore la foto. 3) Crea le copie con ottimizza-foto.ps1 e nomi parlanti (home-fascia-bn.jpg, home-collage-1.jpg, about-hero.jpg…). 4) Per il bianco e nero preferisci il filtro CSS grayscale a una seconda copia, salvo scelta diversa. 5) Verifica che ogni copia stia sotto i 600 KB. 6) Scrivi docs/ASSETS.md.

## Software e tool necessari

- powershell
- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_1.md`
- docs/design-system.md
- scripts/ottimizza-foto.ps1
- src/assets/hero/LEGGIMI.txt
- src/assets/web/
- src/assets/FotoPerHome/
- src/assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/
- docs/ASSETS.md

## Cartelle rilevanti

- src/assets/web/
- docs/

## Contratti, API, schema interessati

- Le pagine importano foto solo da src/assets/web/ e src/assets/hero/

## Grafi rilevanti

—

## Test richiesti

- Nessuna copia in src/assets/web/ supera i 600 KB
- Ogni riga di docs/ASSETS.md ha la sua copia sul disco

## Debiti collegati

—

## Criteri di completamento

- docs/ASSETS.md completo per tutte le sezioni della mappa
- Nessuna foto del sito di riferimento fra le copie

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-006-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-006 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-006-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

36 copie web nuove in `src/assets/web/` (Home, footer, Portfolio, Chi Sono, Lo Studio, FAQ, Contatti, Party Corner
provvisoria), tutte sotto i 600 KB; `docs/ASSETS.md` le registra con originale, dimensioni, peso, B/N e testo
alternativo; `src/assets/assets.test.ts` controlla peso e registro. Test (138), lint e build passano. Foto scelte
in autonomia dai candidati del design system, accettate in review. Chiusa il 4 dicembre 2026. Esito completo:
[TASK-006.esito.md](TASK-006.esito.md).

## Note

- Mancano foto vere per Feste ed Eventi (candidata provvisoria) e Party Corner (serve il brief). Video & Drone non serve più: categoria eliminata in TASK-005.
- `About.tsx` importa ancora l'originale da 14,7 MB: la copia `web/about-hero.jpg` è pronta per TASK-018.
- Le copie dai reportage di luglio e giugno vanno online solo con il consenso degli sposi.
- L'originale di `hero/01-bacio.jpg` non è registrato.

