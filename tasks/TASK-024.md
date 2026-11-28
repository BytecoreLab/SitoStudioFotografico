# TASK-024 — Imposta le pagine Privacy e Cookie policy con testi provvisori

> Progetto: SitoStudioFotografico · Fase 6 — Contatti, qualità e rilascio · Stato: OPEN · Priorità: MEDIUM
> Agente principale: Claude Tech Writer (Tech Writer)

## Obiettivo

/privacy e /cookie-policy hanno una struttura completa e segnaposto evidenti, sono collegate dal modulo e dal footer e sono pronte per i testi validati dal titolare.

## Perché esiste

Il modulo raccoglie nome, email, data e luogo dell'evento: informativa e consenso servono prima di attivarlo. I testi legali non si inventano e non si copiano dal riferimento.

## Scope

Include: LegalPage con indice; sezioni titolare, dati trattati, finalità, base giuridica, conservazione, destinatari (Supabase come fornitore), diritti; elenco dei cookie e dello storage realmente usati (sessione di Supabase Auth per l'admin, font in self-hosting senza cookie); route in App.tsx; link nel footer e nel consenso; ADR. Esclude i testi legali definitivi e il banner dei cookie, non necessario finché ci sono solo strumenti tecnici.

## Come implementarla

1) LegalPage con indice. 2) content/legal.ts con sezioni { id, title, text, provisional }. 3) Route /privacy e /cookie-policy. 4) Verifica nel codice quali cookie e quale storage il sito usa davvero. 5) Link nel footer e nel consenso. 6) docs/adr/ADR-005-cookie-e-consenso.md.

## Software e tool necessari

- claude-code

## File da leggere

- `AGENTS.md`
- `docs/phases/PHASE_6.md`
- src/App.tsx
- src/pages/Privacy.tsx
- src/pages/CookiePolicy.tsx
- src/components/ui/LegalPage.tsx
- src/content/legal.ts
- src/components/Footer.tsx
- src/pages/Contact.tsx
- docs/adr/ADR-005-cookie-e-consenso.md

## Cartelle rilevanti

- src/content/
- docs/adr/

## Contratti, API, schema interessati

- LegalSection { id, title, text, provisional }

## Grafi rilevanti

—

## Test richiesti

- Entrambe le pagine hanno un h1 e l'avviso di testo provvisorio
- Il consenso del modulo collega /privacy
- Il footer collega /privacy e /cookie-policy

## Debiti collegati

—

## Criteri di completamento

- Le pagine esistono con una struttura completa e segnaposto evidenti
- ADR-005 scritto

## Come si consegna

Dalla console di AI Company OS: task → Master Orchestrator → strumento → «Prepara e apri». La consegna controlla che sia tutto pronto, scrive `.aicos/handoffs/TASK-024-<strumento>.md` con ruolo, skill, knowledge e regole dell'agente, e apre lo strumento con il prompt che lo legge. Se avvii l'agente a mano, dagli questo prompt: lo porta al pacchetto, e se la task non è ancora stata consegnata gli fa chiedere la consegna.

> Esegui TASK-024 partendo dal suo pacchetto di consegna, il più recente `.aicos/handoffs/TASK-024-*.md` (ruolo, skill, knowledge e regole); se non c'è, chiedi all'operatore di consegnare la task da AI Company OS prima di cominciare.

## Esito

_Da compilare dall'agente al termine: un riassunto di poche righe e il link a [`TASK-024.esito.md`](TASK-024.esito.md), dove va l'esito completo (cosa è stato fatto, file toccati, test eseguiti, cosa resta)._

## Note

