# Reference visuali — SitoStudioFotografico

Salva qui le immagini che guidano UI, grafica e 3D. Diventano parte del contesto degli agenti.

| Cartella | Contenuto |
|---|---|
| `images/` | immagini generate (es. con Gemini) |
| `mockups/` | mockup e UI kit |
| `screenshots/` | schermate di riferimento o dello stato attuale |
| `design-targets/` | il risultato visivo atteso, per la review finale |

Nomina i file in modo parlante (`dashboard-dark-v2.png`) e, se serve, aggiungi una riga qui sotto
che dica a quale fase o task si riferiscono.

- `screenshots/home-1440.jpg`, `home-375.jpg`, `portfolio-1440.jpg`, `portfolio-375.jpg` — Home e Portfolio
  a pagina intera il 29 novembre 2026, prima dei rifacimenti (TASK-001, Fase 1). Il confronto «dopo» si fa
  con `node scripts/screenshot-pagine.mjs http://localhost:5180 dopo` (vedi `docs/PAGES_AUDIT.md`).
