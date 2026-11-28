# PHASE 3 — Home editoriale

> Progetto: SitoStudioFotografico · Stato: PLANNED · Approvazione: PENDING

## Obiettivo

La Home segue la sequenza del riferimento dalla hero all'invito finale, sopra la base attuale: IntroSplash e HeroSlideshow restano, seguono dichiarazioni, foto a tutto schermo, Chi Sono su salvia, collage, evento in evidenza, collezioni, inviti, testimonianze se reali e ultimi lavori.

## Scope

Include: evoluzione della hero (titolo serif display, variante a coppie di foto su desktop se l'ADR-001 la approva); tutte le sezioni della mappa Home di docs/design-system.md; sezioni condizionate ai contenuti reali (riviste, testimonianze). Esclude le altre pagine.

## Prerequisiti

- Fasi 1 e 2 completate
- Copie web delle foto della Home in docs/ASSETS.md
- Almeno un progetto in evidenza con luogo compilato
- Testi della Home scritti o approvati da Michele, oppure marcati provvisori

## Architettura rilevante

La route / compone le sezioni in src/pages/home/sections/, una per file, con home.css diviso per sezione. Le sezioni usano i componenti ui e i testi di src/content/home.ts. Evento in evidenza e ultimi lavori leggono da src/services/projects.ts. Le sezioni condizionate non vengono rese se il contenuto manca.

## Strategia di implementazione

Tre blocchi in ordine di scroll, ognuno verificato prima del successivo: 1) dalla hero alla citazione centrata; 2) dal collage alle collezioni, con i dati dei progetti in evidenza; 3) dall'invito alla prenotazione all'invito finale. A ogni blocco si controllano lunghezza della pagina, peso della prima schermata e reduced motion.

## Task della fase

| Codice | Titolo | Agente | Priorità |
|---|---|---|---|
| [TASK-012](../../tasks/TASK-012.md) | Home: hero, dichiarazioni, foto a tutto schermo e Chi Sono su salvia | Claude Frontend Engineer | HIGH |
| [TASK-013](../../tasks/TASK-013.md) | Home: collage editoriale, fascia in bianco e nero, evento in evidenza e collezioni | Claude Frontend Engineer | HIGH |
| [TASK-014](../../tasks/TASK-014.md) | Home: invito alla prenotazione, testimonianze, ultimi lavori e invito finale | Claude Frontend Engineer | HIGH |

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

- Una Home con diciassette sezioni può diventare lenta e faticosa: serve un budget di peso e di lunghezza
- Testimonianze, riviste e frasi come 'posti limitati' del riferimento non sono vere per lo studio finché il cliente non le conferma
- La hero a coppie di foto può rompere le didascalie attuali e l'intro: va provata a parte
- Il collage con la parola in trasparenza è decorativo: non deve finire nel testo letto dagli screen reader

## Criteri di completamento

- Tutte le sezioni della mappa Home sono presenti o motivatamente omesse
- IntroSplash e HeroSlideshow funzionano come oggi
- La prima schermata pesa meno di 1 MB
- A 375 px nessuna sezione esce dallo schermo; con reduced motion restano solo dissolvenze

## Criteri di review

- Confronto affiancato con la Home del riferimento: stessa sequenza e ritmo, contenuti e colori nostri
- Nessuna foto, frase o logo del riferimento
- Ogni testo provvisorio è marcato

## Prompt della fase

> Esegui la PHASE 3 seguendo `docs/phases/PHASE_3.md`: una task alla volta, nell'ordine, ciascuna col proprio file.
