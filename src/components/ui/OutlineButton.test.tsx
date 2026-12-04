import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import OutlineButton from './OutlineButton';
import { renderWithRouter } from '../../test/render';

describe('OutlineButton', () => {
    it('con `to` rende un link con l\'href giusto', () => {
        renderWithRouter(<OutlineButton to="/contatti">Verifica la disponibilità</OutlineButton>);

        const link = screen.getByRole('link', { name: 'Verifica la disponibilità' });
        expect(link).toHaveAttribute('href', '/contatti');
        // un link, non un pulsante: niente <button> nella pagina
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('il link si raggiunge con il tasto Tab', async () => {
        const user = userEvent.setup();
        renderWithRouter(<OutlineButton to="/progetti">Scopri il Portfolio</OutlineButton>);

        await user.tab();

        expect(screen.getByRole('link', { name: 'Scopri il Portfolio' })).toHaveFocus();
    });

    it('con `onClick` rende un vero <button type="button">, che risponde a Invio e Spazio', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        renderWithRouter(<OutlineButton onClick={onClick}>Apri</OutlineButton>);

        const button = screen.getByRole('button', { name: 'Apri' });
        expect(button).toHaveAttribute('type', 'button');

        await user.tab();
        expect(button).toHaveFocus();
        await user.keyboard('{Enter}');
        await user.keyboard(' ');
        expect(onClick).toHaveBeenCalledTimes(2);
    });

    it('il tono diventa una classe: scuro di base, chiaro su foto', () => {
        const { rerender } = renderWithRouter(<OutlineButton to="/">Home</OutlineButton>);
        expect(screen.getByRole('link')).toHaveClass('outline-button', 'outline-button--dark');

        rerender(<OutlineButton to="/" tone="light">Home</OutlineButton>);
        expect(screen.getByRole('link')).toHaveClass('outline-button--light');
    });
});
