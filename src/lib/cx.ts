/**
 * Unisce i nomi di classe CSS, saltando quelli vuoti o "spenti".
 * cx('quote-block', tone === 'dark' && 'is-dark', undefined)  ->  'quote-block is-dark' oppure 'quote-block'
 */
export function cx(...parts: Array<string | false | null | undefined>): string {
    return parts.filter(Boolean).join(' ');
}
