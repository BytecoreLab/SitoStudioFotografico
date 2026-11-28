# PHASE 6 — Contatti, qualità e rilascio

> Progetto: SitoStudioFotografico · Stato: PLANNED · Approvazione: PENDING

## Obiettivo

/contatti segue il riferimento e salva le richieste su Supabase con validazione, antispam e RLS; l'admin le legge dalla dashboard; Privacy e Cookie esistono; il sito passa accessibilità e prestazioni, i test end-to-end coprono i percorsi principali e la build di rilascio è pronta.

## Scope

Include: pagina Contatti e modulo; pagine Privacy e Cookie; tabella contact_requests con RLS; collegamento del modulo e scheda Richieste; verifica di accessibilità e prestazioni con le correzioni; Playwright con axe e documento di rilascio. Esclude l'invio automatico di email, la scelta dell'hosting e il deploy in produzione.

## Prerequisiti

- Fasi da 1 a 5 completate
- Dati di contatto reali dal cliente, oppure la decisione di mostrare solo i canali confermati
- Accesso al progetto Supabase con i permessi per creare tabelle e policy

## Architettura rilevante

src/lib/contactRequest.ts definisce con Zod lo schema usato dal modulo. src/services/contactRequests.ts inserisce in contact_requests con la chiave anon: la RLS permette ad anon solo l'insert, e select e update solo a chi ha profiles.role = 'admin'. Honeypot e tempo minimo nel modulo, vincoli CHECK nel database. AdminDashboard e Login si caricano con React.lazy. Playwright vive in e2e/ con un progetto desktop e uno mobile; le chiamate a Supabase sono intercettate.

## Strategia di implementazione

1) Pagina e modulo con lo schema di validazione. 2) Pagine legali e consenso prima di raccogliere dati veri. 3) Tabella, vincoli e RLS con una migrazione. 4) Collegamento e scheda Richieste. 5) Misure, correzioni e nuove misure. 6) Test end-to-end e build di rilascio.

## Task della fase

| Codice | Titolo | Agente | Priorità |
|---|---|---|---|
| [TASK-023](../../tasks/TASK-023.md) | Rifai la pagina Contatti sul modello del riferimento | Claude Frontend Engineer | HIGH |
| [TASK-024](../../tasks/TASK-024.md) | Imposta le pagine Privacy e Cookie policy con testi provvisori | Claude Tech Writer | MEDIUM |
| [TASK-025](../../tasks/TASK-025.md) | Crea la tabella contact_requests con RLS su Supabase | Claude Database Engineer | HIGH |
| [TASK-026](../../tasks/TASK-026.md) | Collega il modulo a Supabase e aggiungi la scheda Richieste | Claude Frontend Engineer | HIGH |
| [TASK-027](../../tasks/TASK-027.md) | Verifica accessibilità e prestazioni di tutte le pagine | LFM Test Engineer | HIGH |
| [TASK-028](../../tasks/TASK-028.md) | Scrivi i test end-to-end e prepara la build di rilascio | LFM Test Engineer | HIGH |

## Agenti coinvolti

- Frontend Engineer
- Tech Writer
- Database Engineer
- Test Engineer
- Learning Coach

## Software necessari

- claude-code
- supabase
- powershell
- github

## File e contesto necessari

- `MASTER_PROMPT.md`
- `docs/IMPLEMENTATION_PLAN.md`
- i documenti delle task elencate sopra
- `references/` se la fase riguarda UI o grafica

## Debiti aperti

Nessuno registrato alla generazione.

## Rischi

- Con la chiave anon chiunque può inserire righe: servono RLS solo-insert, limiti di lunghezza e honeypot; un vero rate limit richiede una Edge Function
- Una policy RLS sbagliata esporrebbe a chiunque le richieste, che contengono dati personali
- Il modulo raccoglie dati personali: informativa e consenso devono esistere prima di attivare il salvataggio
- Una Home lunga e ricca di foto come il riferimento rischia di superare il budget di peso
- React Router in modalità SPA richiede un rewrite verso index.html sull'hosting

## Criteri di completamento

- Una richiesta valida compare nella scheda Richieste; una non valida è rifiutata da modulo e database
- Un utente anonimo non può leggere contact_requests, verificato con la chiave anon
- Lighthouse mobile Accessibilità ≥ 95 su ogni pagina pubblica
- npm run build, npm run lint, npm run test e i test e2e passano
- docs/RELEASE.md descrive come pubblicare e cosa verificare

## Criteri di review

- Contatti affiancata a quella del riferimento: stessa essenzialità, contenuti nostri
- Errori del modulo collegati ai campi e annunciati agli screen reader
- Nessuna violazione axe seria o critica; docs/QUALITY_REPORT.md con le misure prima e dopo

## Prompt della fase

> Esegui la PHASE 6 seguendo `docs/phases/PHASE_6.md`: una task alla volta, nell'ordine, ciascuna col proprio file.
