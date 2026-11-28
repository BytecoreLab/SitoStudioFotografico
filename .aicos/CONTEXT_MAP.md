# Mappa del contesto — SitoStudioFotografico

Direttiva permanente: **minimizzare i token spostando il contesto persistente nei file e recuperando
solo ciò che serve.** Ogni livello sa dove trovare il livello sotto.

| Livello | File | Chi lo scrive | Chi lo legge |
|---|---|---|---|
| Progetto | `MASTER_PROMPT.md`, `.aicos/project.json` | operatore (brainstorming con ChatGPT Classic) | Master Orchestrator |
| Piano | `docs/IMPLEMENTATION_PLAN.md`, `.aicos/plan.json` | Master Orchestrator | operatore (approvazione), agenti |
| Fase | `docs/phases/PHASE_N.md` | Master Orchestrator | agenti della fase |
| Task | `tasks/TASK-NNN.md` | Master Orchestrator; l'agente ne compila l'*Esito*: un riassunto e il link | agente assegnato |
| Esito | `tasks/TASK-NNN.esito.md` | l'agente, a fine lavoro: cosa ha fatto, file toccati, test, cosa resta | operatore (review), console |
| Handoff | `.aicos/handoffs/TASK-NNN-<target>.md` | Master Orchestrator | agente esterno (Claude Code, Codex, …) |
| Decisioni | `docs/adr/ADR-NNN-*.md` | agenti, operatore | tutti |
| Reference | `references/images`, `references/mockups`, `references/screenshots`, `references/design-targets` | operatore (es. Gemini), agenti | agenti di UI, grafica, 3D |

Prompt tipo, che la consegna dalla console (Master Orchestrator → «Prepara e apri») scrive e passa allo
strumento insieme al pacchetto:

> Leggi .aicos/handoffs/TASK-NNN-<strumento>.md ed esegui la task che descrive.

Se avvii l'agente a mano, il prompt che porta al pacchetto è quello del documento della task:

> Esegui TASK-NNN partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-NNN-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Direttiva sul riferimento visivo (2026-11-28)

Questo progetto **aggiorna** pagine esistenti con una direzione precisa dell'operatore: **molto ispirato
a <https://robertopanciatici.com/>, con il design attuale come base**. Ogni task che produce o modifica
interfaccia legge, prima di scegliere struttura, colori, misure o animazioni:

| Riferimento | Che cosa fissa |
|---|---|
| `references/design-targets/robertopanciatici.md` | **struttura e ritmo** di ogni pagina, sezione per sezione; cosa si prende e cosa mai |
| `docs/adr/ADR-001-direzione-visiva.md` (da TASK-003) | la decisione approvata: font, uso dell'oro, varianti della hero |
| `src/pages/Home.tsx` e `src/styles/home.css` | la **base**: intro, hero a scorrimento, sezione con foto che si scopre |
| `src/pages/Projects.tsx` e `src/styles/portfolio.css` | la **base**: titoli di pagina, racconti alternati, invito su foto, catalogo |
| `src/styles/index.css` (e `tokens.css` da TASK-004) | palette salvia e antracite, oro, logo |
| `references/screenshots/` (da TASK-001) | come appaiono oggi Home e Portfolio, su desktop e a 375 px |
| `docs/design-system.md` (da TASK-003) | mappa delle sezioni per pagina, token, componenti, `--gold` o `--gold-text` |

Dove la base fissa un valore (colori, logo, intro), il valore non si sceglie: si copia. Dove il
riferimento fissa una struttura, la si segue con contenuti, foto e testi dello studio: **dal riferimento
non si copiano mai foto, testi, loghi, font o codice.** Codice dell'app e piano
stanno nello stesso repository git; restano locali solo i pacchetti di consegna (`.aicos/handoffs/`) e le copie
di sicurezza (`.aicos/upgrades/`).
