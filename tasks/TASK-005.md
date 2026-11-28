# TASK-005 — Raccogli dati e testi in src/content senza dati inventati

> Progetto: SitoStudioFotografico · Fase 1 — Fondamenta e direzione visiva · Stato: OPEN · Priorità: HIGH
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

siteConfig, servizi, categorie, testimonianze e FAQ stanno in file tipizzati in src/content; i campi non verificati restano vuoti e le sezioni che dipendono da loro non vengono mostrate.

## Perché esiste

Telefono, email, indirizzo, orari, social e statistiche sono scritti a mano nelle pagine e alcuni sono esempi; il riferimento ha testimonianze, riviste e FAQ che per lo studio vanno chieste, non inventate.

## Scope

Include: src/content/site.ts (nome, claim, area di lavoro e campi facoltativi per email, telefono, indirizzo, orari, P.IVA, Instagram, Facebook); services.ts; categories.ts usato da Portfolio e CategoryView; testimonials.ts (vuoto finché il cliente non fornisce testimonianze con consenso); faq.ts (domande proposte, provisional); press.ts (vuoto salvo pubblicazioni reali); elenco in docs/PAGES_AUDIT.md di ciò che manca. Esclude il rifacimento grafico delle pagine.

## Come implementarla

1) Definisci i tipi SiteConfig, Service, Category, Testimonial, FaqItem, PressMention. 2) Riempi siteConfig solo con ciò che è verificato. 3) Sposta l'elenco delle categorie da Projects.tsx e slugToCategory da CategoryView.tsx in categories.ts. 4) Sposta i servizi da Studio.tsx e le opzioni del select di Contact.tsx in services.ts con un id stabile. 5) Prepara faq.ts con domande tipiche marcate provisional e risposte vuote da far scrivere a Michele. 6) Aggiorna docs/PAGES_AUDIT.md con i contenuti da chiedere al cliente.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_1.md`
- src/pages/Projects.tsx
- src/pages/CategoryView.tsx
- src/pages/Studio.tsx
- src/pages/Contact.tsx
- src/content/site.ts
- src/content/services.ts
- src/content/categories.ts
- src/content/testimonials.ts
- src/content/faq.ts
- src/content/press.ts
- docs/PAGES_AUDIT.md

## Cartelle rilevanti

- src/content/

## Contratti, API, schema interessati

- SiteConfig { name, claim, area, email?, phone?, address?, hours?, vatNumber?, instagramUrl?, facebookUrl? }
- Service { id: 'matrimonio' | 'eventi' | 'video' | 'corporate' | 'party', title, text, image? }
- Category { slug: 'matrimoni' | 'feste-ed-eventi' | 'video-drone', name, cover, description? }; categoryBySlug(slug): Category | undefined
- Testimonial { quote, author, projectId?, consent: true }
- FaqItem { id, question, answer?, provisional? }

## Grafi rilevanti

—

## Test richiesti

- categoryBySlug restituisce undefined per uno slug sconosciuto
- Con testimonials vuoto un helper hasTestimonials restituisce false
- Nessun campo facoltativo di siteConfig contiene valori di esempio (test che cerca i numeri e gli indirizzi segnaposto noti)

## Debiti collegati

—

## Criteri di completamento

- Nessun numero di telefono, email o indirizzo di esempio nel codice
- Portfolio e CategoryView usano la stessa fonte delle categorie
- docs/PAGES_AUDIT.md elenca i contenuti da chiedere al cliente

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-005-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-005 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-005-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-005.esito.md`](TASK-005.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

