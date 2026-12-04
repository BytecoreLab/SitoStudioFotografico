import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import DisplayHeading from './DisplayHeading';

describe('DisplayHeading', () => {
    it.each([1, 2, 3] as const)('con level={%i} rende un solo heading, di quel livello', level => {
        render(
            <DisplayHeading level={level} size="section">
                Racconti visivi <em>eleganti</em>
            </DisplayHeading>,
        );

        const headings = screen.getAllByRole('heading');
        expect(headings).toHaveLength(1);
        expect(screen.getByRole('heading', { level })).toBe(headings[0]);
        expect(headings[0].tagName).toBe(`H${level}`);
    });

    it('la parola accentata resta dentro il titolo, in <em>, e il nome è la frase intera', () => {
        render(
            <DisplayHeading level={2} size="statement">
                Matrimoni <em>autentici</em>
            </DisplayHeading>,
        );

        const heading = screen.getByRole('heading', { level: 2, name: 'Matrimoni autentici' });
        expect(heading.querySelector('em')).toHaveTextContent('autentici');
    });

    it('la misura non cambia il livello: un h3 può essere grande come un hero', () => {
        render(<DisplayHeading level={3} size="hero">Titolo</DisplayHeading>);

        const heading = screen.getByRole('heading', { level: 3 });
        expect(heading).toHaveClass('display-heading--hero');
    });

    it('maiuscolo e allineamento diventano classi, solo se richiesti', () => {
        const { rerender } = render(<DisplayHeading level={2} size="section">Titolo</DisplayHeading>);
        const heading = screen.getByRole('heading');
        expect(heading).not.toHaveClass('is-uppercase');
        expect(heading).not.toHaveClass('is-center');

        rerender(<DisplayHeading level={2} size="section" uppercase align="center">Titolo</DisplayHeading>);
        expect(screen.getByRole('heading')).toHaveClass('is-uppercase', 'is-center');
    });
});
