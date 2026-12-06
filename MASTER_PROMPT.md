# MASTER PROMPT — SitoStudioFotografico

> Progetto #14 di AI Company OS. Scritto il 28 novembre 2026 dall'analisi del codice di questo repository,
> aggiornato lo stesso giorno con la direzione visiva richiesta dall'operatore.
> Descrive l'**aggiornamento delle pagine** del sito, non un sito nuovo.

## Idea

Il sito di Michele De Marco, fotografo e videomaker di matrimoni ed eventi in Campania, ha già una
Home e un Portfolio rifatti: intro con il logo su pagina chiara, hero a tutto schermo con foto che
scorrono, sezioni che si scoprono allo scroll, palette salvia e antracite verde, oro `#C9A84C` per gli
accenti. Le altre pagine sono rimaste alla prima versione: stili in linea, foto di Unsplash, dati di
contatto di esempio, un modulo che non invia nulla, pagine vuote.

## Direzione visiva

**Il sito deve essere molto ispirato a <https://robertopanciatici.com/>, tenendo come base il design
attuale.** La scheda `references/design-targets/robertopanciatici.md` descrive sezione per sezione che
cosa si prende e come lo si traduce.

- **Dal riferimento** si prendono struttura e ritmo: hero con titolo serif enorme, dichiarazioni in
  serif sottile su più righe, alternanza di fondo chiaro, fasce salvia piene, foto a tutto schermo e
  fasce scure, citazioni con virgolette grandi, collage editoriali asimmetrici, collezioni su salvia,
  inviti su foto, header della Home che diventa una barra chiara fissa con menu e pulsante Contatti, footer con
  griglia di foto, pagina storia con crediti dell'evento e sequenza editoriale, pagina FAQ, modulo
  Contatti essenziale.
- **Dalla base attuale** restano: palette (i salvia `#B8BDB0` e `#A7AE9E` coincidono già con quelli del
  riferimento), antracite verde, oro come accento parco, logo, IntroSplash, HeroSlideshow con le
  didascalie, PhotoStrip e racconti alternati del Portfolio, preset di animazione.
- **Mai** dal riferimento: foto, testi, testimonianze, loghi di riviste, nome, file dei font, codice.
  Il serif display commerciale del riferimento si sostituisce con un serif libero simile, in self-hosting.

## Stato attuale (rilevato dal codice)

| Route | Pagina | Stato |
|---|---|---|
| `/` | `Home.tsx` | Base aggiornata (IntroSplash, HeroSlideshow, Chi Sono animata); finisce dopo Chi Sono: va completata con le sezioni del riferimento |
| `/progetti` | `Projects.tsx` | Già vicina al riferimento (PhotoStrip, «Vai a», racconti alternati, invito, catalogo): si allinea |
| `/studio` | `Studio.tsx` | Da rifare: stili in linea, icone a carattere Unicode, nessuna foto |
| `/about` | `About.tsx` | Da rifare: due foto Unsplash, statistiche non verificate, originale da 14,7 MB importato |
| `/contatti` | `Contact.tsx` | Da rifare: telefono, email, indirizzo e orari di esempio; social generici; il modulo non salva nulla |
| `/progetti/:id` | `SingleProject.tsx` | Da rifare come «storia»: oggi stili in linea e un testo fisso uguale per tutti |
| `/categoria/:slug` | `CategoryView.tsx` | Da rifare: stili in linea, slug sconosciuto senza 404 |
| `/party` | `PartyCorner.tsx` | Vuota: solo un titolo |
| `/faq` | — | Non esiste: da creare sul modello del riferimento |
| `*` | — | Manca la pagina 404 |
| `/login`, `/admin` | `Login.tsx`, `AdminDashboard.tsx` | Area riservata: si toccano solo i campi nuovi dei progetti e la scheda Richieste |

Il lavoro della nuova Home e del Portfolio è stato committato su `main` il 28 novembre 2026 e pubblicato su
GitHub e GitLab (vedi la nota in `tasks/TASK-001.md`).

## Obiettivi

1. Tutte le pagine pubbliche seguono la struttura e il ritmo del riferimento, sopra la base visiva
   attuale, attraverso token, tipografia e componenti condivisi.
2. La Home diventa una landing editoriale completa, dalla hero all'invito finale.
3. Ogni progetto del Portfolio si apre come una storia, con luogo, crediti e sequenza editoriale.
4. Nessun contenuto inventato: foto, contatti, numeri, testimonianze e testi legali sono reali o
   segnalati come provvisori in modo evidente.
5. Il modulo Contatti salva davvero la richiesta su Supabase e l'admin la legge dalla dashboard.
6. Il sito è navigabile da ogni pagina, accessibile (WCAG AA), leggero e con metadati corretti.

## Utenti e scenari

- **Coppie di sposi** che valutano il fotografo: scorrono la Home, aprono una storia, leggono Chi Sono
  e le FAQ, chiedono la disponibilità per una data.
- **Clienti di feste ed eventi** che cercano un servizio foto o video e arrivano a Lo Studio o al Party
  Corner.
- **Michele (admin)** che carica i progetti, ne sceglie alcuni in evidenza e legge le richieste.

## Funzionalità

- Sistema condiviso: token, serif display libero e sans leggero in self-hosting, preset di animazione,
  componenti `DisplayHeading` (anche con parole accentate), `Eyebrow`, `OutlineButton`, `PageHero`,
  `FullBleedImage`, `QuoteBlock`, `SageBand`, `EditorialSplit`, `CtaBand`, `PlaceholderNotice`.
- Cornice: in Home header trasparente che diventa barra fissa con menu e pulsante Contatti, menu a tutta pagina
  (nelle altre pagine l'header ha solo il logo, per scelta),
  footer con link, pulsante, social e griglia di foto, metadati per pagina, 404.
- Dati dei progetti: luogo, data, introduzione, crediti, «in evidenza» e ordine, modificabili dalla
  dashboard admin.
- Home: le sezioni del riferimento tradotte con contenuti dello studio (vedi la scheda).
- Portfolio allineato; storie `/progetti/:id`; categorie `/categoria/:slug`.
- Chi Sono, Lo Studio, FAQ, Party Corner sul modello del riferimento.
- Contatti: fascia salvia, modulo essenziale, salvataggio su Supabase con RLS, scheda Richieste,
  Privacy e Cookie con testi provvisori.

## Vincoli tecnici e stack

- Restano: React 19, TypeScript, Vite, React Router 7 (`react-router-dom`), Framer Motion, Swiper,
  yet-another-react-lightbox, Supabase (Auth, Database, Storage).
- Si aggiungono: font in self-hosting con Fontsource; Vitest, Testing Library, Playwright con axe;
  Zod per lo schema della richiesta di contatto.
- Codice e piano stanno nello stesso repository: `src/` per l'app; `MASTER_PROMPT.md`, `AGENTS.md`, `docs/`,
  `tasks/`, `references/` e `.aicos/plan.json` per il piano. `.aicos/handoffs/` e `.aicos/upgrades/` restano locali.
- Le foto entrano nel sito solo come **copie web** create con `scripts/ottimizza-foto.ps1`; il video
  `Trailer/v&a trailer.mp4` (oltre 1 GB) non entra nel bundle né nel repository.
- Nessuna chiave privata nel frontend: solo `VITE_SUPABASE_URL` e la chiave anon, con RLS attiva.
- Le modifiche allo schema di Supabase sono migrazioni SQL versionate e additive.
- La navbar completa c'è **solo in Home**, per scelta dell'operatore confermata il 4 dicembre 2026: nelle altre
  pagine l'header mostra solo il logo e si naviga dal footer. È voluto, non è un difetto da correggere
  (ADR-001, *Revisione*).

## Da confermare con il cliente

- Telefono, email, indirizzo, orari, P.IVA, link Instagram e Facebook reali.
- Numeri di Chi Sono, pubblicazioni su riviste, premi: si mostrano solo se veri.
- Testimonianze di clienti reali, con il consenso a pubblicarle.
- Domande e risposte per la pagina FAQ.
- Che cosa offre il **Party Corner** e con quali foto.
- Testi di Privacy e Cookie policy validati dal titolare.
- Foto per hero, collage, fasce e collezioni; luogo e crediti dei progetti già caricati.

## Fuori scope

- Copiare contenuti, immagini o codice del sito di riferimento.
- Ridisegnare la dashboard admin oltre ai campi nuovi dei progetti e alla scheda Richieste.
- Pagamenti, calendario di prenotazione, blog, negozio, multilingua, sezione per fotografi.
- Scelta dell'hosting e deploy in produzione (il piano arriva a una build verificata).

## Criteri di successo

- Confrontate affiancate con il riferimento, Home, Portfolio, storia, Chi Sono, FAQ e Contatti ne
  seguono struttura e ritmo, con palette, logo e intro del sito attuale.
- Nessuna immagine o testo presi dal riferimento, da Unsplash o da placehold.co; nessun dato di
  contatto di esempio; nessun numero, rivista o testimonianza non confermati.
- Una richiesta inviata da `/contatti` compare nella dashboard admin; dati non validi vengono rifiutati.
- Lighthouse su mobile: Accessibilità ≥ 95; nessuna immagine sopra i 600 KB nelle pagine pubbliche.
- `npm run build`, `npm run lint` e i test (unitari ed e2e) passano.
