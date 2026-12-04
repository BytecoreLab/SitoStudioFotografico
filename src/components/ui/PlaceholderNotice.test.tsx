import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import PlaceholderNotice from './PlaceholderNotice';

afterEach(() => {
    vi.unstubAllEnvs();
});

describe('PlaceholderNotice', () => {
    it('in sviluppo mostra il segnaposto con che cosa manca', () => {
        render(<PlaceholderNotice>Citazione di una coppia, con il consenso</PlaceholderNotice>);

        expect(screen.getByRole('note', { name: 'Contenuto da completare' })).toHaveTextContent(
            'Citazione di una coppia, con il consenso',
        );
    });

    it('nella build pubblicata non mostra niente', () => {
        vi.stubEnv('DEV', false);
        const { container } = render(<PlaceholderNotice>Qualcosa che manca</PlaceholderNotice>);

        expect(container).toBeEmptyDOMElement();
    });
});
