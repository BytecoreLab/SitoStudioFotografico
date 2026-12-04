// Contrasto fra due colori secondo WCAG 2.1 (https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio).
// Va da 1:1 (stesso colore) a 21:1 (nero su bianco). Il testo normale vuole almeno 4,5:1.

/** '#7D6218' -> [125, 98, 24] */
function hexToRgb(hex: string): [number, number, number] {
    const match = /^#([0-9a-f]{6})$/i.exec(hex.trim());
    if (!match) throw new Error(`Colore non valido: «${hex}» (serve #RRGGBB)`);
    const value = parseInt(match[1], 16);
    return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

/** Luminanza relativa: quanto "pesa" la luce del colore per l'occhio (0 nero, 1 bianco) */
function luminance(hex: string): number {
    const [r, g, b] = hexToRgb(hex).map(channel => {
        const c = channel / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Il rapporto di contrasto, per esempio 5.28 per 5,28:1 */
export function contrastRatio(foreground: string, background: string): number {
    const [light, dark] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
    return (light + 0.05) / (dark + 0.05);
}

/** Legge i token "--nome: #RRGGBB;" da un file CSS e li restituisce come { nome: '#RRGGBB' } */
export function readColorTokens(css: string): Record<string, string> {
    const tokens: Record<string, string> = {};
    for (const [, name, value] of css.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) {
        tokens[name] = value;
    }
    return tokens;
}
