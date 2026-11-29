# Lezione — Mettere al sicuro il lavoro e fotografare il punto di partenza

## In parole semplici

Prima di rifare un sito conviene fare due cose: mettere al sicuro quello che c'è e fotografarlo. È come un
trasloco: prima si fa l'inventario e si scattano foto delle stanze, poi si comincia a spostare i mobili. In
questa task abbiamo detto a git quali file non deve mai salvare (16 GB di foto originali), aperto un
«ramo» di lavoro separato, scritto l'inventario delle pagine (`docs/PAGES_AUDIT.md`) e costruito un piccolo
programma che fotografa le pagine a pagina intera, così dopo ogni modifica si potrà confrontare prima e dopo.

## Prova a prevedere

Nella cartella `src/assets/` ci sono `photos/`, `photos (1)/`, `web/` e `hero/`. Nel file `.gitignore`
scriviamo una sola riga: `/src/assets/photos*/`. Quali di queste cartelle git smetterà di vedere?

**Risposta**: solo `photos/` e `photos (1)/`. L'asterisco vale «qualunque seguito, anche niente», quindi
`photos` e `photos (1)` corrispondono; `web` e `hero` non cominciano con `photos` e restano tracciate. La
barra finale dice «solo cartelle» e quella iniziale «a partire dalla radice del progetto».

## Passo 1 — Dire a git che cosa non salvare

**File**: `.gitignore` (già scritto)

```gitignore
# Reportage completi consegnati dal cliente (photos/, photos (1)/, ...): migliaia di
# originali da 10-36 MB, oltre 16 GB in tutto. Restano solo sul PC; nel sito entrano
# le copie web fatte con scripts/ottimizza-foto.ps1 (vedi docs/PAGES_AUDIT.md)
/src/assets/photos*/
```

**Riga per riga**

- `# Reportage completi…` — le righe che iniziano con `#` sono commenti: git le salta, ma chi apre il file
  capisce *perché* la regola esiste.
- `/` all'inizio — la regola vale solo a partire dalla cartella del progetto, non per ogni cartella
  `src/assets` che dovesse comparire più in basso.
- `photos*` — l'asterisco accetta qualunque seguito: `photos`, `photos (1)`, domani `photos (2)`.
- `/` alla fine — la regola vale solo per le cartelle, non per un file che si chiamasse `photos.txt`.

Per controllare che la regola funzioni si chiede a git chi esclude un file:

```powershell
git check-ignore -v "src/assets/photos (1)/Galleria/AR505679.jpg"
```

La risposta `.gitignore:32:/src/assets/photos*/` dice file, riga e regola che lo escludono.

**Perché**: git conserva per sempre ogni versione di ogni file. 16 GB di foto renderebbero il repository
lentissimo da scaricare, GitHub rifiuterebbe il push, e nel sito non servono: lì entrano solo copie da poche
centinaia di kB. Gli originali vanno protetti in un altro modo (disco esterno o cloud).

## Passo 2 — Un ramo di lavoro separato

**File**: nessuno, è un comando (già eseguito)

```powershell
git switch -c feature/aggiornamento-pagine
```

**Riga per riga**

- `git switch` — passa a un altro ramo (branch).
- `-c` — «create»: il ramo non esiste ancora, crealo partendo da quello attuale (`main`).
- `feature/aggiornamento-pagine` — il nome: il prefisso `feature/` dice che è un ramo per una funzionalità.

**Perché**: su un ramo separato si può sbagliare senza toccare `main`. Quando il lavoro è pronto e
rivisto, l'operatore decide se unirlo. Il ramo parte da `main`, quindi contiene già il commit della nuova
Home e del nuovo Portfolio: il lavoro in corso è al sicuro anche qui.

## Passo 3 — Parlare con il browser: il collegamento

**File**: `scripts/screenshot-pagine.mjs` (già scritto)

```js
function collega(url) {
    return new Promise((risolvi, rifiuta) => {
        const ws = new WebSocket(url);
        let ultimoId = 0;
        const inAttesa = new Map();
        ws.addEventListener('message', evento => {
            const messaggio = JSON.parse(evento.data);
            const attesa = inAttesa.get(messaggio.id);
            if (!attesa) return;
            inAttesa.delete(messaggio.id);
            if (messaggio.error) attesa.rifiuta(new Error(messaggio.error.message));
            else attesa.risolvi(messaggio.result);
        });
        ws.addEventListener('error', () => rifiuta(new Error(`Collegamento a ${url} non riuscito`)));
        ws.addEventListener('open', () => risolvi({
            invia(metodo, parametri = {}) {
                const id = ++ultimoId;
                ws.send(JSON.stringify({ id, method: metodo, params: parametri }));
                return new Promise((ok, ko) => inAttesa.set(id, { risolvi: ok, rifiuta: ko }));
            },
            chiudi: () => ws.close(),
        }));
    });
}
```

**Riga per riga**

- `new WebSocket(url)` — apre una linea sempre aperta con Chrome. Node 22 e successivi hanno `WebSocket` di
  serie: non serve installare niente.
- `let ultimoId = 0` — ogni comando che mandiamo avrà un numero, 1, 2, 3…
- `const inAttesa = new Map()` — un registro «numero del comando → chi aspetta la risposta».
- `ws.addEventListener('message', …)` — ogni volta che Chrome risponde, leggiamo il numero (`messaggio.id`)
  e svegliamo chi aspettava proprio quella risposta.
- `if (messaggio.error) attesa.rifiuta(…)` — se Chrome segnala un errore, la Promise fallisce e lo script si
  ferma con un messaggio chiaro.
- `invia(metodo, parametri)` — manda un comando, per esempio `Page.navigate`, e restituisce una Promise
  che si risolve quando arriva la risposta con lo stesso `id`.

**Perché**: il Chrome DevTools Protocol è lo stesso canale che usano gli strumenti per sviluppatori del
browser e Playwright. Usarlo direttamente costa una ventina di righe e ci evita una dipendenza pesante,
che il piano aggiunge solo con TASK-028.

## Passo 4 — Scattare una pagina intera

**File**: `scripts/screenshot-pagine.mjs` (già scritto)

```js
await pagina.invia('Emulation.setDeviceMetricsOverride', {
    width: schermo.width, height: schermo.height, deviceScaleFactor: 1, mobile: schermo.mobile,
});
await pagina.invia('Page.navigate', { url: `${BASE}${percorso}` });
await aspettaChe(pagina, "document.readyState === 'complete'", 20000, 'caricamento');
await aspettaChe(pagina, "!document.querySelector('.intro-splash')", 10000, 'fine dell\'intro');

// Le sezioni compaiono quando entrano nello schermo: si scorre tutta la pagina una volta
await valuta(pagina, `(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += Math.round(innerHeight * 0.5)) {
        scrollTo(0, y);
        await new Promise(r => setTimeout(r, 300));
    }
    scrollTo(0, document.documentElement.scrollHeight);
    await new Promise(r => setTimeout(r, 1500));
    scrollTo(0, 0);
})()`);

await aspettaChe(pagina, '[...document.images].every(img => img.complete)', 20000, 'caricamento delle foto');
await aspettaChe(pagina, pronta, 20000, 'pagina pronta');
await attendi(700);

const altezza = await valuta(pagina, 'document.documentElement.scrollHeight');
const { data } = await pagina.invia('Page.captureScreenshot', {
    format: 'jpeg',
    quality: 80,
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: schermo.width, height: altezza, scale: 1 },
});
```

**Riga per riga**

- `Emulation.setDeviceMetricsOverride` — finge uno schermo largo 1440 o 375 px; con `mobile: true` il
  browser si comporta come un telefono.
- `Page.navigate` — apre la pagina, come scrivere l'indirizzo nella barra.
- `aspettaChe(…)` — ripete una domanda ogni 250 ms finché la risposta è «sì» o scade il tempo: qui aspetta il
  caricamento e la fine dell'intro con il logo.
- il ciclo `for` con `scrollTo` — scorre mezza schermata alla volta. Serve perché le sezioni del sito usano
  `whileInView` di Framer Motion: restano invisibili finché non entrano nello schermo almeno una volta.
- `scrollTo(0, 0)` — torna in cima, così la barra di navigazione è al suo posto.
- `every(img => img.complete)` — aspetta che tutte le foto siano arrivate, anche quelle di Supabase.
- `pronta` — una condizione diversa per pagina: in Home aspetta che le scritte della hero siano a piena
  opacità.
- `captureBeyondViewport: true` e `clip` con l'altezza intera — fotografa tutta la pagina, non solo la parte
  visibile.
- `format: 'jpeg', quality: 80` — un PNG di 5 000 px di altezza peserebbe megabyte; il JPEG resta sotto i
  500 kB.

**Perché**: uno screenshot «a mano» cambia ogni volta (larghezza, momento dell'animazione, foto ancora da
caricare). Uno script fa sempre gli stessi passi, quindi le foto «prima» e «dopo» sono davvero
confrontabili.

## Mettiti alla prova

### Quiz — Quale riga di `.gitignore` esclude `src/assets/photos/` e `src/assets/photos (1)/` ma lascia tracciata `src/assets/web/`?

- [ ] `src/assets/`
- [x] `/src/assets/photos*/`
- [ ] `*.jpg`

**Spiegazione**: `src/assets/` escluderebbe tutto, anche le copie web e il logo che il sito usa; `*.jpg`
escluderebbe ogni JPEG del progetto, comprese le copie in `src/assets/web/` e `src/assets/hero/`.
`/src/assets/photos*/` colpisce solo le cartelle che iniziano con `photos`.

### Completa — il comando che crea un ramo nuovo e ci si sposta sopra

```powershell
git ___ -c feature/aggiornamento-pagine
```

**Soluzione**: `switch`

**Spiegazione**: `git switch` cambia ramo; con `-c` prima lo crea partendo da quello attuale. Il vecchio
equivalente è `git checkout -b`.

### Trova l'errore — la storia sbagliata resta sullo schermo

Questo è un pezzo semplificato di `src/pages/SingleProject.tsx`, com'è oggi. L'audit ha trovato che, passando
da una storia a un indirizzo con un id che non esiste, resta visibile la storia di prima.

```tsx
useEffect(() => {
    const carica = async () => {
        const { data, error } = await supabase.from('projects').select('*').eq('id', id).single();
        if (!error && data) setProject(data);
        setLoading(false);
    };
    if (id) carica();
}, [id]);
```

**Soluzione**: riga 4

**Spiegazione**: quando l'id non esiste Supabase risponde con un errore, e la riga 4 aggiorna `project` solo
se va tutto bene: in caso di errore lo stato tiene il progetto precedente, perché React non smonta la pagina
quando cambia solo `:id`. La correzione è aggiornare lo stato in entrambi i casi, per esempio
`setProject(error ? null : data);`, e rimettere `setLoading(true)` all'inizio di `carica`. Non è stato
corretto in questa task: lo farà TASK-016.

### Spiega a parole tue — Perché le foto originali dei matrimoni non vanno nel repository, e che cosa entra invece nel sito?

**Punti chiave**:

- git conserva per sempre ogni versione: 16 GB lo renderebbero enorme e GitHub rifiuterebbe il push.
- Il sito non ha bisogno degli originali: una foto a tutto schermo basta a 2200 px e sotto i 600 kB.
- Le copie web si creano con `scripts/ottimizza-foto.ps1` e sono quelle che si committano.
- Gli originali vanno protetti con una copia di sicurezza fuori da git.
- Prima di pubblicare foto di persone serve il loro consenso, soprattutto per i bambini.

## Cosa hai imparato

- **`.gitignore`**: elenca ciò che git non deve vedere; `/` iniziale ancora la regola alla radice, `*` accetta
  qualunque seguito, `/` finale vale solo per le cartelle.
- **`git check-ignore -v`**: dice quale riga di `.gitignore` esclude un file.
- **Branch**: un ramo separato permette di lavorare senza toccare `main`; si crea con `git switch -c`.
- **Audit**: prima di cambiare, si scrive com'è adesso, con i problemi e chi li risolverà.
- **Chrome DevTools Protocol**: si comanda il browser con messaggi JSON numerati su un WebSocket.
- **Screenshot confrontabili**: stessa larghezza, pagina scorsa tutta, foto caricate, animazioni finite.
