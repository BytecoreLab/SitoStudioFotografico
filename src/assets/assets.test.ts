/// <reference types="node" />
// Controlla le copie web delle foto (TASK-006): leggere, e tutte registrate in docs/ASSETS.md.
// Legge i file dal disco con Node: Vitest gira dalla cartella del progetto (npm run test).
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const LIMITE_KB = 600;
const cartellaWeb = join(process.cwd(), 'src', 'assets', 'web');
const registro = readFileSync(join(process.cwd(), 'docs', 'ASSETS.md'), 'utf8');

const copieSulDisco = readdirSync(cartellaWeb).filter((nome) => /\.(jpe?g|png|webp)$/i.test(nome));

// Ogni percorso src/assets/web/... o src/assets/hero/... scritto nelle righe delle tabelle
const copieNelRegistro = [
    ...new Set(
        registro
            .split('\n')
            .filter((riga) => riga.startsWith('|'))
            .flatMap((riga) => riga.match(/src\/assets\/(?:web|hero)\/[\w.-]+\.(?:jpe?g|png|webp)/gi) ?? []),
    ),
];

describe('copie web delle foto', () => {
    it.each(copieSulDisco)('web/%s pesa al massimo 600 KB', (nome) => {
        const kb = statSync(join(cartellaWeb, nome)).size / 1024;
        expect(kb, `${nome} pesa ${Math.round(kb)} KB`).toBeLessThanOrEqual(LIMITE_KB);
    });

    it('il registro elenca almeno una copia', () => {
        expect(copieNelRegistro.length).toBeGreaterThan(0);
    });

    it.each(copieNelRegistro)('%s, scritta in docs/ASSETS.md, esiste sul disco', (percorso) => {
        expect(existsSync(join(process.cwd(), percorso))).toBe(true);
    });

    it.each(copieSulDisco)('web/%s ha la sua riga in docs/ASSETS.md', (nome) => {
        expect(copieNelRegistro).toContain(`src/assets/web/${nome}`);
    });
});
