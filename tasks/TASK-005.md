# TASK-005 — Raccogli dati e testi in src/content senza dati inventati

> Progetto: SitoStudioFotografico · Fase 1 — Fondamenta e direzione visiva · Stato: DONE · Priorità: HIGH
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

Dati e testi condivisi in `src/content/` (`site`, `categories`, `services`, `testimonials`, `press`, `faq`), tipizzati;
contatti, social, orari e P.IVA vuoti, e Contatti non li mostra più (tolti tutti i dati di esempio). Portfolio e
CategoryView leggono le categorie dallo stesso file; Lo Studio e il modulo Contatti leggono `services.ts`. Su richiesta
dell'operatore è stata eliminata la sezione **Video & Drone**. 32 test nuovi; `vitest`, `lint` e `build` verdi.
**Chiusa dall'operatore in AI Company OS il 4 dicembre 2026, dopo la review.** Esito completo: [TASK-005.esito.md](TASK-005.esito.md); lezione di ripasso:
[`lessons/TASK-005.lezione.md`](../lessons/TASK-005.lezione.md).

## Note

Scritte dall'agente il 29 novembre 2026.

**Decisioni prese**

- **Video & Drone eliminata** (richiesta dell'operatore durante il lavoro): `CategorySlug` è `'matrimoni' | 'feste-ed-eventi'`,
  il servizio `video` si chiama «Videomaking» e il drone è tolto anche da Lo Studio («dronisti»), Chi Sono e dalle tendine
  della dashboard admin. Il contratto `Category` della sezione *Contratti* qui sopra va letto senza `'video-drone'`.
- **`cover` facoltativa** (`cover?: string`, il contratto la voleva obbligatoria): per Feste ed Eventi non c'è ancora una
  copia web di una festa vera, e la copertina vecchia del drone non sembra uno scatto dello studio. Meglio vuota che inventata.
  Matrimoni ha una copertina provvisoria (`galleria-2-velo-tramonto.jpg`) finché TASK-006 non chiude.
- **`provisional` anche in `Service`** (non era nel contratto): `video`, `eventi` e `corporate` sono testi mai confermati
  (vedi PAGES_AUDIT); TASK-022 lo usa per `PlaceholderNotice`.
- **`claim` e `area`** sono obbligatori: presi dal sito di oggi («Emozioni da rivivere per sempre.», titolo della hero) e dal
  MASTER_PROMPT («Campania»). «Su tutto il territorio nazionale» non è entrato: da confermare.
- **Aiutanti `contactChannels` e `socialLinks`** in `site.ts`: restituiscono solo i canali presenti, così Contatti (e poi
  navbar e footer, TASK-007/008) non devono ripetere i controlli. Prendono il config come argomento, così il test può
  passarne uno finto.
- **Contatti senza dati**: la colonna «Informazioni» sparisce del tutto e il modulo resta da solo, centrato (640 px).
  Nessun altro cambio grafico.
- **«Il Team» e «Tecnica e Passione»** non sono servizi: restano in `Studio.tsx` come `studioNotes` (vanno in `studio.ts`
  con TASK-019). Le icone dei servizi restano in `Studio.tsx`: sono grafica, non contenuto.
- **Nessun commit**: nella stessa cartella lavoravano in parallelo TASK-004 (`package.json`, `src/lib/`, `tokens.css`,
  `fonts.css`, `main.tsx`, `index.css`) e TASK-006 (`docs/ASSETS.md`, `src/assets/web/*`). Un commit avrebbe preso anche
  il loro lavoro a metà. `Projects.tsx` è stato modificato per ultimo, dopo aver controllato che nessuno l'avesse toccato.

**Debiti e cose notate, non fatte**

- `/categoria/video-drone` (e ogni slug sconosciuto) mostra lo slug grezzo: serve la 404 (TASK-011, TASK-017).
- La dashboard admin offre la categoria «Servizi Corporate», che non ha una pagina `/categoria/...`: un progetto caricato lì
  compare solo nell'elenco del Portfolio. Da decidere con l'operatore (TASK-010). Le tendine dell'admin hanno ancora i nomi
  scritti a mano: potrebbero leggere `categories.ts`, ma oggi l'admin ha una categoria in più.
- Se su Supabase esiste un progetto con categoria «Video & Drone», ora non ha più una pagina di categoria (l'audit del
  29 novembre diceva che non ce n'erano).
- Da allineare alla decisione sul drone: TASK-013 (collezioni e test), TASK-023 (test sul servizio video),
  `docs/design-system.md` e `references/design-targets/robertopanciatici.md` (riga 12), `docs/ASSETS.md` (TASK-006),
  `.aicos/plan.json`, `src/dev/Specimen.tsx`.
- TASK-006 ha preparato `home-collezione-matrimoni.jpg` e `home-collezione-feste.jpg`: quando chiude, diventano le `cover`
  di `categories.ts`.
- Restano scritti nelle pagine dati non verificati fuori scope: numeri di Chi Sono (TASK-018), «tutto il territorio
  nazionale» in Home e Portfolio (TASK-012, TASK-015), «in tutta Italia» nel footer (TASK-008).

**Alla chiusura (4 dicembre 2026)**: allineati alla decisione sul drone TASK-013 (collezioni e test), TASK-023 (test su
`?servizio=video`), `.aicos/plan.json`, `docs/design-system.md` e `references/design-targets/robertopanciatici.md`
(riga 12). Restano `docs/ASSETS.md` (di TASK-006, ancora aperta) e la pagina di prova `src/dev/Specimen.tsx`.

