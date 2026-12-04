/*
  Screenshot di riferimento delle pagine, a pagina intera, su desktop (1440 px) e telefono (375 px).
  Servono a confrontare il sito prima e dopo ogni rifacimento (criteri di review della Fase 1).

  Uso, con il sito già avviato (npm run dev):
    node scripts/screenshot-pagine.mjs                       -> usa http://localhost:5180
    node scripts/screenshot-pagine.mjs http://localhost:5174 -> un altro indirizzo
    node scripts/screenshot-pagine.mjs http://localhost:5180 dopo -> file con il suffisso "-dopo"

  Non installa nulla: apre Chrome (o Edge) in modalità headless e lo comanda con il
  Chrome DevTools Protocol, attraverso il WebSocket che Node 22+ ha già di serie.
  Il percorso del browser si può forzare con la variabile d'ambiente CHROME_PATH.
*/
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE = (process.argv[2] ?? 'http://localhost:5180').replace(/\/$/, '');
const SUFFISSO = process.argv[3] ? `-${process.argv[3]}` : '';
const CARTELLA = 'references/screenshots';

const PAGINE = [
    // In Home si aspetta che l'intro sparisca e che le scritte della hero siano comparse.
    // Dal TASK-004 l'animazione sta sul contenitore del titolo (l'h1 è un DisplayHeading fermo):
    // si guarda l'opacità del contenitore, e tutte le scritte devono essere arrivate.
    { nome: 'home', percorso: '/', pronta: "!document.querySelector('.intro-splash') && document.querySelector('.hero.is-caption') && [...document.querySelectorAll('.hero__content > *')].every(el => getComputedStyle(el).opacity === '1')" },
    { nome: 'portfolio', percorso: '/progetti', pronta: "!document.querySelector('.portfolio-message')" },
];

const SCHERMI = [
    { nome: '1440', width: 1440, height: 900, mobile: false },
    { nome: '375', width: 375, height: 812, mobile: true },
];

const BROWSER = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
].find(percorso => percorso && existsSync(percorso));

const attendi = ms => new Promise(risolvi => setTimeout(risolvi, ms));

// Un collegamento CDP: ogni comando ha un id, la risposta con lo stesso id chiude la Promise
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

async function valuta(pagina, espressione) {
    const { result, exceptionDetails } = await pagina.invia('Runtime.evaluate', { expression: espressione, awaitPromise: true, returnByValue: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
}

async function aspettaChe(pagina, espressione, timeoutMs, descrizione) {
    const fine = Date.now() + timeoutMs;
    while (Date.now() < fine) {
        if (await valuta(pagina, `Boolean(${espressione})`).catch(() => false)) return true;
        await attendi(250);
    }
    console.warn(`  ! ${descrizione}: non successo entro ${timeoutMs / 1000} s, scatto lo stesso`);
    return false;
}

async function scatta(porta, { nome, percorso, pronta }, schermo) {
    const risposta = await fetch(`http://127.0.0.1:${porta}/json/new?about:blank`, { method: 'PUT' });
    const scheda = await risposta.json();
    const pagina = await collega(scheda.webSocketDebuggerUrl);
    try {
        await pagina.invia('Page.enable');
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

        // Foto caricate (comprese quelle che arrivano da Supabase) e pagina pronta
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
        const file = join(CARTELLA, `${nome}-${schermo.nome}${SUFFISSO}.jpg`);
        writeFileSync(file, Buffer.from(data, 'base64'));
        console.log(`  ${file}  ${schermo.width}x${altezza}  ${Math.round(Buffer.byteLength(data, 'base64') / 1024)} KB`);
    } finally {
        pagina.chiudi();
        await fetch(`http://127.0.0.1:${porta}/json/close/${scheda.id}`).catch(() => {});
    }
}

async function main() {
    if (!BROWSER) throw new Error('Chrome o Edge non trovato: indica il percorso con la variabile CHROME_PATH');
    mkdirSync(CARTELLA, { recursive: true });

    // Profilo temporaneo: niente cache, cookie o sessioni del browser di tutti i giorni
    const profilo = mkdtempSync(join(tmpdir(), 'screenshot-pagine-'));
    const browser = spawn(BROWSER, [
        '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profilo}`,
        '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--disable-extensions', 'about:blank',
    ], { stdio: 'ignore' });

    try {
        // Il browser scrive in DevToolsActivePort la porta scelta e l'indirizzo del suo WebSocket
        const filePorta = join(profilo, 'DevToolsActivePort');
        for (let i = 0; i < 100 && !existsSync(filePorta); i++) await attendi(100);
        const [porta, percorsoWs] = readFileSync(filePorta, 'utf8').trim().split('\n');

        console.log(`Screenshot di ${BASE} con ${BROWSER}`);
        for (const pagina of PAGINE) {
            for (const schermo of SCHERMI) await scatta(porta, pagina, schermo);
        }

        const controllo = await collega(`ws://127.0.0.1:${porta}${percorsoWs}`);
        await controllo.invia('Browser.close').catch(() => {});
        controllo.chiudi();
    } finally {
        browser.kill();
        await attendi(500);
        try { rmSync(profilo, { recursive: true, force: true }); } catch { /* il profilo temporaneo resta: nessun danno */ }
    }
}

main().catch(errore => {
    console.error(errore.message);
    process.exit(1);
});
