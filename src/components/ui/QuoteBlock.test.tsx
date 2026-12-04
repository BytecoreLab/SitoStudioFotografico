import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import QuoteBlock from './QuoteBlock';

const frase = 'Frase di prova per il test.';

describe('QuoteBlock', () => {
    it('mette la citazione in un <blockquote>', () => {
        render(<QuoteBlock quote={frase} author="Michele" />);

        const blockquote = screen.getByRole('blockquote');
        expect(blockquote.tagName).toBe('BLOCKQUOTE');
        expect(blockquote).toHaveTextContent(frase);
    });

    it('mostra l\'autore quando c\'è, come didascalia della figura', () => {
        const { container } = render(<QuoteBlock quote={frase} author="Michele De Marco" />);

        const caption = container.querySelector('figcaption');
        expect(caption).toHaveTextContent('Michele De Marco');
        // la firma sta fuori dal blockquote: è chi parla, non parte della citazione
        expect(screen.getByRole('blockquote')).not.toHaveTextContent('Michele De Marco');
    });

    it.each([
        ['manca', undefined],
        ['è vuoto', ''],
    ])('non mostra nessuna firma quando l\'autore %s', (_caso, author) => {
        const { container } = render(<QuoteBlock quote={frase} author={author} />);

        expect(container.querySelector('figcaption')).toBeNull();
    });

    it('le virgolette grandi sono decorazione: nascoste allo screen reader', () => {
        const { container } = render(<QuoteBlock quote={frase} />);

        expect(container.querySelector('.quote-block__mark')).toHaveAttribute('aria-hidden', 'true');
    });
});
