# PHASE 5 — Chi Sono, Lo Studio, FAQ e Party Corner

> Progetto: SitoStudioFotografico · Stato: PLANNED · Approvazione: PENDING

## Obiettivo

Le pagine di presentazione seguono il riferimento: Chi Sono come la sua About, Lo Studio con i servizi come collezioni, una pagina FAQ nuova, il Party Corner dal brief del cliente; tutti i testi sono di Michele o marcati provvisori.

## Scope

Include: rifacimento di About.tsx e Studio.tsx; nuova pagina /faq; Party Corner; revisione dei testi di Home, Chi Sono, Lo Studio, FAQ e Party Corner con l'elenco da approvare. Esclude Contatti e le pagine legali.

## Prerequisiti

- Fasi 1 e 2 completate
- Copie web delle foto delle quattro pagine in docs/ASSETS.md
- Brief del Party Corner e risposte alle FAQ dal cliente, oppure testi provvisori segnalati

## Architettura rilevante

Ogni pagina ha il suo CSS (about.css, studio.css, faq.css, party.css) e i testi in src/content con il campo provisional. La FAQ usa elementi details/summary o un accordion accessibile con aria-expanded. Le CTA usano /contatti?servizio=<id>.

## Strategia di implementazione

1) Chi Sono: hero in bianco e nero, bio a due colonne, fascia salvia, manifesto su foto, invito. 2) Lo Studio: servizi come collezioni, come lavoro, invito. 3) FAQ: fascia salvia, blocco editoriale, domande a fisarmonica, invito. 4) Party Corner dal brief. 5) Revisione dei testi.

## Task della fase

| Codice | Titolo | Agente | Priorità |
|---|---|---|---|
| [TASK-018](../../tasks/TASK-018.md) | Rifai Chi Sono sul modello della About del riferimento | Claude Frontend Engineer | HIGH |
| [TASK-019](../../tasks/TASK-019.md) | Rifai Lo Studio con i servizi come collezioni | Claude Frontend Engineer | MEDIUM |
| [TASK-020](../../tasks/TASK-020.md) | Crea la pagina FAQ | Claude Frontend Engineer | MEDIUM |
| [TASK-021](../../tasks/TASK-021.md) | Realizza il Party Corner dal brief del cliente | Claude Frontend Engineer | MEDIUM |
| [TASK-022](../../tasks/TASK-022.md) | Rivedi i testi delle pagine e segna quelli da approvare | Claude Tech Writer | MEDIUM |

## Agenti coinvolti

- Frontend Engineer
- Tech Writer
- UI/UX Designer
- Test Engineer
- Learning Coach

## Software necessari

- claude-code
- webstorm

## File e contesto necessari

- `MASTER_PROMPT.md`
- `docs/IMPLEMENTATION_PLAN.md`
- i documenti delle task elencate sopra
- `references/` se la fase riguarda UI o grafica

## Debiti aperti

Nessuno registrato alla generazione.

## Rischi

- I numeri 50+ e 100+ di Chi Sono non sono verificati: senza conferma non si pubblicano
- Le risposte delle FAQ (prezzi, tempi di consegna, trasferte) impegnano lo studio: le scrive o le approva Michele
- Il contenuto del Party Corner non è noto: inventarlo è vietato
- Le pagine personali del riferimento (preferenze, formazione) non hanno un equivalente: si includono solo se Michele lo vuole

## Criteri di completamento

- Nessuna immagine esterna in /about, /studio, /faq e /party
- Le quattro pagine usano i componenti condivisi e la mappa di docs/design-system.md
- /faq è nella navigazione, nel footer e nella sitemap
- docs/TESTI_DA_APPROVARE.md elenca ogni testo provvisorio

## Criteri di review

- Confronto affiancato con About e FAQ del riferimento
- Nessun testo del riferimento, nemmeno tradotto
- Le foto hanno testi alternativi descrittivi

## Prompt della fase

> Esegui la PHASE 5 seguendo `docs/phases/PHASE_5.md`: una task alla volta, nell'ordine, ciascuna col proprio file.
