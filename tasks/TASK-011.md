# TASK-011 — Imposta metadati per pagina e la pagina 404

> Progetto: SitoStudioFotografico · Fase 2 — Cornice del sito e dati dei progetti · Stato: OPEN · Priorità: MEDIUM
> Agente principale: Claude Frontend Engineer (Frontend Engineer)

## Obiettivo

index.html ha lang='it', titolo reale e favicon dello studio; ogni route imposta titolo, descrizione e Open Graph; ogni indirizzo, progetto o categoria sconosciuti mostrano una 404 nello stile del sito.

## Perché esiste

Oggi la scheda del browser dice 'sito-studio-react', la lingua dichiarata è l'inglese, il favicon è quello di Vite e App.tsx non ha una route di fallback.

## Scope

Include: index.html; components/Seo.tsx; Seo nelle pagine esistenti; favicon e apple-touch-icon dal logo; og:image da una copia web; public/robots.txt e public/sitemap.xml; pages/NotFound.tsx come pagina e componente riusabile; Route path='*'. Esclude prerendering e SSR, da valutare in un ADR se servono.

## Come implementarla

1) index.html: lang='it', titolo e descrizione di base. 2) Seo con <title>, description e i tag Open Graph. 3) Seo in ogni pagina. 4) Favicon dal logo. 5) robots.txt e sitemap delle route pubbliche. 6) NotFound con DisplayHeading e due OutlineButton verso / e /progetti; Route path='*'.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_2.md`
- index.html
- src/App.tsx
- src/components/Seo.tsx
- src/pages/NotFound.tsx
- public/favicon.svg
- public/robots.txt
- public/sitemap.xml

## Cartelle rilevanti

- public/
- src/components/

## Contratti, API, schema interessati

- Seo: { title: string, description: string, image?: string }
- NotFound: { title?, message? }

## Grafi rilevanti

—

## Test richiesti

- Ogni route imposta il document.title atteso
- Una route inesistente mostra la 404 con i link a / e /progetti
- index.html ha lang='it'

## Debiti collegati

—

## Criteri di completamento

- Nessuna traccia del template Vite in titolo e favicon
- Sitemap con tutte le route pubbliche, compresa /faq

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-011-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-011 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-011-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-011.esito.md`](TASK-011.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

