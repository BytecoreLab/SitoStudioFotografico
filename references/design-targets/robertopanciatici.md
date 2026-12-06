# Riferimento visivo — robertopanciatici.com

> Analizzato il 28 novembre 2026 a 1440 × 900 (Home, About, Portfolio, una storia di matrimonio, FAQ,
> Contatti). È il **modello di struttura e di ritmo** delle pagine; la **base** resta il design attuale
> del sito (palette, logo, oro, intro, hero a scorrimento, PhotoStrip, racconti del Portfolio).
> Ogni task di interfaccia apre questa scheda e, se serve, il sito stesso nel browser.

## Che cosa si prende e che cosa no

| Si prende (ispirazione) | Non si prende mai |
|---|---|
| Struttura delle pagine, ordine e ritmo delle sezioni | Foto, video, testi, citazioni dei clienti del sito |
| Alternanza fondo chiaro / fascia salvia / foto a tutto schermo / fascia scura | Logo, nome, loghi delle riviste e premi |
| Scala tipografica: serif sottile molto grande per i titoli, sans leggero per i testi piccoli | I file dei font (Silk Serif è commerciale): si usa un serif libero simile |
| Header trasparente sull'hero che diventa barra chiara fissa con il menu e il pulsante Contatti | Il codice e la struttura HTML del template |
| Pulsanti a contorno sottile, blocchi citazione con virgolette grandi | Affermazioni che per lo studio non sono vere (riviste, paesi, «posti limitati») |
| Pagina storia: hero, crediti dell'evento su fascia salvia, sequenza editoriale di foto | |

## Palette a confronto

| Ruolo | Riferimento | Sito attuale | Decisione |
|---|---|---|---|
| Fondo chiaro | `#FAFAF8`, `#F9F7F4` | `--bg-primary #F4F5F0` | resta il nostro |
| Fascia grigia chiara | `#F7F7F7` | `--bg-secondary #E8EAE3` | resta il nostro |
| Salvia | `#B8BDB0`, `#A7AE9E` | `--bg-sage #B8BDB0`, `--bg-sage-deep #A7AE9E` | **identici**: si usano di più, come fasce intere |
| Scuro | `#2E292A` (antracite caldo) | `--bg-dark #2F332D` (antracite verde) | resta il nostro |
| Accento | quasi assente (bronzo solo sui pulsanti dei cookie) | oro `#C9A84C` | resta il nostro, più parco: linee, eyebrow su scuro, dettagli |

## Tipografia osservata

| Uso | Riferimento | Proposta per il sito (da confermare in ADR-001) |
|---|---|---|
| Titolo dell'hero | serif display Extra Light, 100 px, maiuscolo, interlinea 1,2 | serif display libero e sottile (es. Cormorant Garamond 300, Bodoni Moda, Gilda Display), maiuscolo, `clamp(3rem, 8vw, 6.25rem)` |
| Titoli di sezione | serif Light 55 px, minuscolo naturale, interlinea 1,2 | stesso serif, `clamp(2.2rem, 4.5vw, 3.5rem)` |
| Titoli misti | alcune parole in serif più pieno nella stessa frase («in **eleganza** ed **emozioni**») | stessa tecnica: parole accentate con peso maggiore, non con l'oro |
| Eyebrow e sottotitoli | sans 300 (Nunito/Poppins), 18-20 px, spaziatura 2 px, spesso maiuscolo | sans leggero libero (es. Jost o Nunito 300), già usato `letter-spacing` ampio |
| Testo | sans leggero, colore antracite attenuato | resta il sans attuale, più leggero |

Oggi il sito usa Georgia: va sostituito con un serif display in self-hosting (Fontsource), con
Georgia come ripiego.

## Home — sequenza delle sezioni

| # | Sezione del riferimento | Come la traduciamo |
|---|---|---|
| 1 | **Hero divisa in due foto** affiancate che cambiano a coppie, titolo maiuscolo enorme che attraversa entrambe, sottotitolo sans maiuscolo; header trasparente con logo, icone social e menu | Restano **IntroSplash** e **HeroSlideshow**; su desktop la slideshow può mostrare coppie di foto verticali (variante da valutare), titolo serif display maiuscolo al centro |
| 2 | **Dichiarazione**: eyebrow piccolo, titolo serif su tre righe, sottotitolo | Dichiarazione dello studio in tre righe (testo di Michele) |
| 3 | Fascia grigia con **loghi delle riviste** | Solo se ci sono pubblicazioni reali; altrimenti si omette |
| 4 | **Foto a tutto schermo con citazione** sovrapposta (virgolette grandi, testo, firma) | Citazione di un cliente reale o frase di Michele |
| 5 | **Foto a tutto schermo con titolo misto** e paragrafo, pulsante a contorno «Prenota la data» | «Verifica la disponibilità» verso /contatti |
| 6 | **Presentazione del fotografo su fascia salvia**: nome in serif grande, ruolo, tre paragrafi, pulsante, ritratto a destra | La sezione Chi Sono attuale, portata su fascia salvia piena |
| 7 | **Citazione centrata** su fondo chiaro | Citazione breve, con attribuzione corretta |
| 8 | **Collage editoriale asimmetrico**: foto alta a sinistra, titolo a destra, foto più piccole sfalsate, parola enorme in trasparenza dietro | Collage con foto dello studio e la parola «Campania» (o altra) in trasparenza |
| 9 | **Fascia foto in bianco e nero** a tutta larghezza | Una foto in B/N dei nostri matrimoni |
| 10 | **Dichiarazione di stile** centrata | Il nostro stile in una frase |
| 11 | **Evento in evidenza**: sfondo del luogo a tutta larghezza, luogo e titolo a sinistra, scheda verticale con frecce precedente/successivo | Progetti «in evidenza» da Supabase (servono i campi luogo e in_evidenza) |
| 12 | **Collezioni su salvia** («La visione»): tre schede con titolo sopra la foto, pulsante | Matrimoni · Feste ed Eventi → /categoria/:slug (Video & Drone eliminata, TASK-005) |
| 13 | **Invito alla prenotazione** su foto scura: eyebrow, titolo, pulsante | «Date disponibili per la prossima stagione» solo se vero; testo provvisorio |
| 14 | **Foto a tutto schermo con titolo** e, sotto, **testimonianza** su fascia scura | Solo testimonianze reali fornite dal cliente |
| 15 | **Ultimi lavori**: griglia 2 grandi + 3 piccole, categoria sopra, titolo sotto | Ultimi 5 progetti da Supabase |
| 16 | **Testimonianza su salvia** con foto a destra | Come 14 |
| 17 | **Invito finale** su foto a tutto schermo | CtaBand verso /contatti |
| 18 | **Footer**: colonna di link, pulsante «Scrivimi», icone social, griglia di 6 foto Instagram, barra scura con copyright, P.IVA, Cookie, Privacy | Stessa struttura; foto Instagram locali con link al profilo (niente API), P.IVA solo se fornita |

## Header e menu

- In cima all'hero: trasparente, logo a sinistra, icone social a destra, icona menu.
- Dopo lo scroll: barra chiara fissa con logo, link (Chi sono, Portfolio, FAQ, …) e un pulsante
  «Contatti» a contorno.
- Menu a scomparsa a tutta pagina con «Chiudi».
- **Qui non seguiamo il riferimento**: da noi header e menu completi ci sono solo in Home; nelle altre
  pagine l'header mostra solo il logo e si naviga dal footer. Scelta dell'operatore, confermata il 4 dicembre 2026
  ([ADR-001](../../docs/adr/ADR-001-direzione-visiva.md), *Revisione*).

## Altre pagine

| Pagina del riferimento | Struttura | Pagina nostra |
|---|---|---|
| About | hero B/N a tutto schermo con titolo e sottotitolo · bio a due colonne con foto · fascia riviste · fascia salvia con foto e testo · manifesto su foto a tutto schermo · sezioni personali · invito | `/about` |
| Portfolio | fascia riviste · titolo «lavori in evidenza» · barra «Vai a» · storie alternate (etichetta categoria, titolo grande, luogo, «vedi di più») · striscia di 4 foto con titolo sotto · griglia collezioni con «vedi galleria» · invito Instagram · citazione · invito finale | `/progetti` (già molto vicino: si allinea) |
| Storia di un matrimonio | hero B/N con titolo e introduzione · crediti dell'evento su salvia (luogo, organizzazione, fiori, abito…) · introduzione con invito accanto a una foto · lunga sequenza editoriale: coppie di verticali e orizzontali a tutta larghezza · invito | `/progetti/:id` |
| FAQ | hero su salvia con invito «Chiedici qualsiasi cosa» · blocco editoriale foto + testo · domande e risposte · invito | **nuova** `/faq` |
| Contatti | fascia salvia con titolo e sottotitolo · modulo semplice a campi pieni grigio chiaro (nome, email, data, luogo, servizio, come ci hai conosciuto, messaggio) · invio con pulsante salvia pieno · nessun indirizzo esposto | `/contatti` |

## Movimento

Dissolvenze e salite leggere allo scroll, foto che si scoprono, slideshow lenta nell'hero. Niente
effetti vistosi: il sito attuale ha già i preset giusti (`reveal`, `zoom`, `fadeUp`), da mantenere e
da ridurre con `prefers-reduced-motion`.

## Peso

Il riferimento carica molte immagini grandi (la sola storia supera i 23 000 px di altezza). Noi restiamo
nel budget del piano: copie web sotto i 600 KB, lazy loading fuori dalla prima schermata.
