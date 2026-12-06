# TASK-011 — Imposta metadati per pagina e la pagina 404

> Progetto: SitoStudioFotografico · Fase 2 — Cornice del sito e dati dei progetti · Stato: DONE · Priorità: MEDIUM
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

index.html in italiano con titolo, descrizione e icone dal logo (fotocamera); componente `Seo` (tag nativi di React 19)
in tutte le pagine, testi in `src/content/seo.ts`; `og-image.jpg`, `robots.txt` e `sitemap.xml` (con `/faq`);
`NotFound` per `path="*"`, progetto e categoria inesistenti. 329 test verdi, tsc ed eslint puliti.
Da fare in review: controllo visivo della 404 (browser non disponibile). Dominio segnaposto nella sitemap.
**Chiusa dall'operatore il 6 dicembre 2026**, anche in AI Company OS. Esito completo: [TASK-011.esito.md](TASK-011.esito.md) · lezione: [lessons/TASK-011.lezione.md](../lessons/TASK-011.lezione.md)

## Note

- **Decisione** (agente): i metadati di `index.html` hanno `data-static-seo` e `main.tsx` li toglie all'avvio, perché
  React 19 aggiunge un secondo `<title>` invece di sostituire quello esistente, e il browser mostra il primo.
- **Decisione** (agente): `Seo` ha anche `noindex?`, oltre al contratto `{ title, description, image? }`.
- **Decisione** (agente): sitemap e robots con dominio segnaposto `dominio-da-definire.example`: l'hosting non è scelto.
- **Debito**: anteprime social per pagina solo con prerendering/SSR (escluso, da valutare in un ADR).
- **Debito**: la 404 risponde HTTP 200 (SPA): da sistemare nella configurazione dell'hosting.
- **Notato, non fatto**: `public/icons.svg` è del template Vite e non è usato.
