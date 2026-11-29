// Controlla che la pagina di prova /__specimen (TASK-003) NON finisca nella build di produzione.
//
// Uso, nella cartella sito-studio-react:
//   node scripts/verifica-specimen.mjs
//
// Fa due build in una cartella temporanea (dist/ non viene toccata):
//   1. di controllo, in modalità sviluppo: lì la pagina DEVE esserci. Se non ci fosse, i segni che
//      cerchiamo sarebbero sbagliati e il controllo vero passerebbe sempre, senza dimostrare niente.
//   2. di produzione: lì la pagina NON deve esserci.
// Esce con codice 1 se qualcosa non torna, così può girare anche nella CI.

import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { build } from 'vite';

// Segni che esistono solo nella pagina di prova: il percorso, il titolo del pannello, Google Fonts
const SEGNI = ['__specimen', 'Specimen tipografico', 'fonts.googleapis.com'];

async function costruisci(mode) {
    // NODE_ENV decide il valore di import.meta.env.DEV: va fissato prima di ogni build
    process.env.NODE_ENV = mode === 'production' ? 'production' : 'development';
    const outDir = await mkdtemp(path.join(tmpdir(), `specimen-${mode}-`));
    try {
        await build({ mode, logLevel: 'error', build: { outDir, emptyOutDir: true, minify: mode === 'production' } });
        const trovati = [];
        for (const file of await readdir(outDir, { recursive: true })) {
            if (/specimen/i.test(file)) trovati.push(`${file} (nome del file)`);
            if (!/\.(html|js|css)$/.test(file)) continue;
            const testo = await readFile(path.join(outDir, file), 'utf8');
            for (const segno of SEGNI) {
                if (testo.includes(segno)) trovati.push(`${file} contiene «${segno}»`);
            }
        }
        return trovati;
    } finally {
        await rm(outDir, { recursive: true, force: true });
    }
}

let ok = true;

const controllo = await costruisci('development');
if (controllo.length === 0) {
    ok = false;
    console.error('✗ Controllo: nella build di sviluppo la pagina di prova non si trova. I segni cercati non valgono più: aggiornali.');
} else {
    console.log(`✓ Controllo: nella build di sviluppo la pagina di prova c'è (${controllo.length} segni trovati).`);
}

const produzione = await costruisci('production');
if (produzione.length > 0) {
    ok = false;
    console.error('✗ La pagina di prova è finita nella build di produzione:');
    for (const riga of produzione) console.error(`  - ${riga}`);
} else {
    console.log('✓ Produzione: nessuna traccia di /__specimen, del suo file o di Google Fonts.');
}

process.exit(ok ? 0 : 1);
