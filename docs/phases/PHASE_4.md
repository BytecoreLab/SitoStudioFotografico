# PHASE 4 — Portfolio, storie e categorie

> Progetto: SitoStudioFotografico · Stato: PLANNED · Approvazione: PENDING

## Obiettivo

Il Portfolio è allineato al riferimento senza perdere ciò che già funziona; ogni progetto si apre come una storia con hero, crediti su salvia e sequenza editoriale; le categorie sono collezioni curate.

## Scope

Include: allineamento di Projects.tsx; rifacimento di SingleProject.tsx come storia; rifacimento di CategoryView.tsx con CategoryJump condiviso. Esclude modifiche allo schema oltre la fase 2.

## Prerequisiti

- Fase 2 completata (servizio projects e campi nuovi)
- Luogo e crediti compilati per almeno due progetti

## Architettura rilevante

Tutte e tre le pagine leggono da src/services/projects.ts. La sequenza editoriale della storia alterna coppie di foto verticali e foto orizzontali a tutta larghezza in base alle proporzioni naturali delle immagini. CategoryJump vive in components/ e legge categories.ts. NotFound copre id e slug sconosciuti.

## Strategia di implementazione

1) Portfolio: tipografia, etichette con luogo, striscia di quattro foto, griglia collezioni, invito Instagram, citazione, invito finale. 2) Storia: hero in bianco e nero, crediti, introduzione con invito, sequenza editoriale, lightbox, storia successiva. 3) Categorie sul modello delle collezioni.

## Task della fase

| Codice | Titolo | Agente | Priorità |
|---|---|---|---|
| [TASK-015](../../tasks/TASK-015.md) | Allinea il Portfolio al riferimento mantenendo la base attuale | Claude Frontend Engineer | MEDIUM |
| [TASK-016](../../tasks/TASK-016.md) | Rifai il dettaglio del progetto come storia editoriale | Claude Frontend Engineer | HIGH |
| [TASK-017](../../tasks/TASK-017.md) | Rifai le pagine di categoria come collezioni | Claude Frontend Engineer | MEDIUM |

## Agenti coinvolti

- Frontend Engineer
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

- Le foto delle gallerie arrivano da Supabase Storage a piena risoluzione: senza lazy loading e dimensioni la storia diventa pesantissima
- Il carosello automatico attuale compete con la sequenza editoriale e disturba chi usa il lettore di schermo
- Gli slug delle categorie devono restare uguali ai valori della colonna category

## Criteri di completamento

- Una storia mostra luogo, crediti e introduzione quando ci sono e funziona senza
- Id e slug sconosciuti mostrano la 404
- Nessuno stile in linea né hover via JavaScript in SingleProject e CategoryView

## Criteri di review

- Confronto affiancato con Portfolio e storia del riferimento
- Lightbox utilizzabile da tastiera, con testi alternativi
- Immagini fuori dalla prima schermata con loading lazy

## Prompt della fase

> Esegui la PHASE 4 seguendo `docs/phases/PHASE_4.md`: una task alla volta, nell'ordine, ciascuna col proprio file.
