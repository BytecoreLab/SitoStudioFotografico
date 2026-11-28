# IMPLEMENTATION PLAN — SitoStudioFotografico

> Generato dal Master Orchestrator di AI Company OS (import di .aicos/plan.json) a partire da `MASTER_PROMPT.md`. Forma canonica: `.aicos/plan.json`.
> Stato: **da approvare** — nessuna task parte finché la sua fase non è approvata.
> Human-in-the-Loop: GUIDED — imparo facendo

## Sintesi

Aggiornamento delle pagine del sito di Michele De Marco, fotografo e videomaker di matrimoni ed eventi in Campania, molto ispirato a robertopanciatici.com e costruito sopra il design attuale: palette salvia e antracite, oro, logo, intro e hero a scorrimento restano. Dal riferimento si prendono struttura e ritmo (titoli serif enormi, fasce salvia, foto a tutto schermo, citazioni, collage editoriali, header fisso, storie dei matrimoni, FAQ, modulo essenziale), mai foto, testi o loghi. La Home diventa una landing editoriale completa, ogni progetto una storia con luogo e crediti, il modulo Contatti salva su Supabase con RLS e l'admin legge le richieste. Il piano chiude con accessibilità, prestazioni, test end-to-end e una build di rilascio verificata.

## Stack

- React 19
- TypeScript
- Vite
- React Router 7 (react-router-dom)
- Framer Motion
- Swiper
- yet-another-react-lightbox
- Fontsource (serif display e sans leggero in self-hosting)
- Supabase (Auth, PostgreSQL, Storage)
- Zod (schema della richiesta di contatto)
- Vitest + Testing Library
- Playwright + axe
- PowerShell (scripts/ottimizza-foto.ps1)

## Fasi

| Fase | Titolo | Task | Documento |
|---|---|---|---|
| 1 | Fondamenta e direzione visiva | 6 | `docs/phases/PHASE_1.md` |
| 2 | Cornice del sito e dati dei progetti | 5 | `docs/phases/PHASE_2.md` |
| 3 | Home editoriale | 3 | `docs/phases/PHASE_3.md` |
| 4 | Portfolio, storie e categorie | 3 | `docs/phases/PHASE_4.md` |
| 5 | Chi Sono, Lo Studio, FAQ e Party Corner | 5 | `docs/phases/PHASE_5.md` |
| 6 | Contatti, qualità e rilascio | 6 | `docs/phases/PHASE_6.md` |

## Come si procede

1. L'operatore legge questo piano e le fasi, poi le approva (o chiede modifiche) dalla console.
2. Per ogni task il Master Orchestrator propone agente, modello, software e contesto.
3. La task viene eseguita dall'AI Engine o consegnata a un agente esterno con un prompt compatto.
4. L'operatore revisiona l'esito e chiude la task.
