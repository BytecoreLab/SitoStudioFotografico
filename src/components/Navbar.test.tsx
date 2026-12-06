import { afterEach, describe, expect, it } from 'vitest';
import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from './Navbar';
import { navLinks } from '../content/navigation';
import { renderWithRouter } from '../test/render';
import { supabase as fakeSupabase } from '../test/supabaseMock';

// Tutte le voci dei menu, come le legge chi usa uno screen reader
const allLabels = navLinks.map(link => link.label);

/** L'header: il "banner" della pagina */
const header = () => screen.getByRole('banner');

describe('Navbar in Home: menu a tutta pagina', () => {
    it('si apre, mostra tutte le pagine e si chiude con Esc', async () => {
        const user = userEvent.setup();
        renderWithRouter(<Navbar />, { route: '/' });

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        await user.click(screen.getByRole('button', { name: 'Apri il menu' }));

        const menu = screen.getByRole('dialog', { name: 'Menu' });
        const pages = within(within(menu).getByRole('navigation', { name: 'Tutte le pagine' })).getAllByRole('link');
        expect(pages.map(link => link.textContent)).toEqual(allLabels);
        expect(pages.map(link => link.getAttribute('href'))).toEqual(navLinks.map(link => link.path));

        await user.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    });

    it('si chiude anche con il pulsante Chiudi', async () => {
        const user = userEvent.setup();
        renderWithRouter(<Navbar />, { route: '/' });

        await user.click(screen.getByRole('button', { name: 'Apri il menu' }));
        await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Chiudi' }));

        await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    });

    it('blocca lo scroll della pagina finché è aperto e poi lo restituisce', async () => {
        const user = userEvent.setup();
        renderWithRouter(<Navbar />, { route: '/' });

        await user.click(screen.getByRole('button', { name: 'Apri il menu' }));
        expect(document.body.style.overflow).toBe('hidden');

        await user.keyboard('{Escape}');
        expect(document.body.style.overflow).toBe('');
    });

    it('tiene il focus dentro: parte da Chiudi, Tab gira fra le voci, alla chiusura torna all\'icona', async () => {
        const user = userEvent.setup();
        renderWithRouter(<Navbar />, { route: '/' });

        const toggle = screen.getByRole('button', { name: 'Apri il menu' });
        await user.click(toggle);
        const menu = screen.getByRole('dialog');
        const close = within(menu).getByRole('button', { name: 'Chiudi' });
        const focusable = within(menu).getAllByRole('link').concat(close);

        // Appena aperto il focus è su Chiudi
        expect(close).toHaveFocus();

        // Dall'ultima voce, Tab torna alla prima (il logo del menu): non esce mai verso la pagina sotto
        const lastLink = within(menu).getByRole('link', { name: 'Contatti' });
        lastLink.focus();
        await user.tab();
        expect(within(menu).getByRole('link', { name: /torna alla home/i })).toHaveFocus();

        // Dalla prima, Maiusc+Tab va all'ultima
        await user.tab({ shift: true });
        expect(lastLink).toHaveFocus();
        expect(focusable.length).toBe(navLinks.length + 2);

        await user.keyboard('{Escape}');
        expect(toggle).toHaveFocus();
    });

    it('il pulsante del menu dice se il menu è aperto', async () => {
        const user = userEvent.setup();
        renderWithRouter(<Navbar />, { route: '/' });

        const toggle = screen.getByRole('button', { name: 'Apri il menu' });
        expect(toggle).toHaveAttribute('aria-expanded', 'false');
        await user.click(toggle);
        expect(toggle).toHaveAttribute('aria-expanded', 'true');
    });
});

describe('Navbar in Home: la barra', () => {
    it('il link della pagina corrente ha aria-current="page", gli altri no', () => {
        renderWithRouter(<Navbar />, { route: '/' });

        const nav = within(header()).getByRole('navigation', { name: 'Menu principale' });
        expect(within(nav).getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
        expect(within(nav).getByRole('link', { name: 'Portfolio' })).not.toHaveAttribute('aria-current');
        expect(within(nav).getByRole('link', { name: 'Chi Sono' })).not.toHaveAttribute('aria-current');
    });

    it('anche nel menu a tutta pagina la voce corrente ha aria-current="page"', async () => {
        const user = userEvent.setup();
        renderWithRouter(<Navbar />, { route: '/' });

        await user.click(screen.getByRole('button', { name: 'Apri il menu' }));
        const menu = screen.getByRole('dialog');
        expect(within(menu).getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
        expect(within(menu).getByRole('link', { name: 'FAQ' })).not.toHaveAttribute('aria-current');
    });

    it('il pulsante Contatti punta a /contatti, e Contatti non è anche un link di testo', () => {
        renderWithRouter(<Navbar />, { route: '/' });

        const contacts = within(header()).getAllByRole('link', { name: 'Contatti' });
        expect(contacts).toHaveLength(1);
        expect(contacts[0]).toHaveAttribute('href', '/contatti');
        expect(contacts[0]).toHaveClass('outline-button');
    });

    it('mostra tutte le altre pagine come link di testo', () => {
        renderWithRouter(<Navbar />, { route: '/' });

        const list = within(header()).getByRole('list');
        const labels = within(list).getAllByRole('link').map(link => link.textContent);
        expect(labels).toEqual(allLabels.filter(label => label !== 'Contatti'));
    });

    it('le icone social non compaiono quando siteConfig non ha i link', async () => {
        const user = userEvent.setup();
        renderWithRouter(<Navbar />, { route: '/' });

        expect(screen.queryByRole('link', { name: /instagram|facebook/i })).not.toBeInTheDocument();
        await user.click(screen.getByRole('button', { name: 'Apri il menu' }));
        expect(screen.queryByRole('link', { name: /instagram|facebook/i })).not.toBeInTheDocument();
    });

    it('senza login non mostra Dashboard né Logout', () => {
        renderWithRouter(<Navbar />, { route: '/' });

        expect(screen.queryByRole('link', { name: 'Dashboard' })).not.toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Logout' })).not.toBeInTheDocument();
    });

    it('per un admin con il login mostra Dashboard e Logout', async () => {
        fakeSupabase.auth.getSession.mockResolvedValueOnce({
            // Una sessione finta: alla Navbar basta l'id, che nel mock di profiles è un admin
            data: { session: { user: { id: 'utente-admin' } } },
            error: null,
        } as never);
        renderWithRouter(<Navbar />, { route: '/' });

        const nav = within(header()).getByRole('navigation', { name: 'Menu principale' });
        expect(await within(nav).findByRole('link', { name: 'Dashboard' })).toHaveAttribute('href', '/admin');
        expect(within(nav).getByRole('button', { name: 'Logout' })).toBeInTheDocument();
    });
});

describe('Navbar in Home: da trasparente a barra fissa', () => {
    // Un IntersectionObserver finto che il test può comandare: «il sentinel è uscito dallo schermo»
    const original = globalThis.IntersectionObserver;
    let notify: ((visible: boolean) => void) | undefined;
    let observed: Element | undefined;

    class ControlledObserver {
        private readonly callback: IntersectionObserverCallback;
        constructor(callback: IntersectionObserverCallback) {
            this.callback = callback;
        }
        observe(target: Element) {
            observed = target;
            notify = visible => this.callback(
                [{ isIntersecting: visible, target } as IntersectionObserverEntry],
                this as unknown as IntersectionObserver,
            );
        }
        unobserve() {}
        disconnect() {}
        takeRecords() {
            return [];
        }
    }

    afterEach(() => {
        globalThis.IntersectionObserver = original;
        notify = undefined;
        observed = undefined;
    });

    it('sulla prima schermata è trasparente; dopo diventa la barra chiara', () => {
        globalThis.IntersectionObserver = ControlledObserver as unknown as typeof IntersectionObserver;
        renderWithRouter(<Navbar />, { route: '/' });

        // In cima: sotto c'è la hero (zona scura) e il sentinel si vede
        act(() => notify?.(true));
        expect(header()).not.toHaveClass('is-solid');
        expect(observed).toHaveClass('site-header__sentinel');

        // Il sentinel esce dallo schermo: la prima schermata è passata
        act(() => notify?.(false));
        expect(header()).toHaveClass('is-solid');
        // Sulla barra chiara il testo è scuro: niente contesto .on-dark, Contatti a contorno scuro
        expect(header()).not.toHaveClass('on-dark');
        expect(within(header()).getByRole('link', { name: 'Contatti' })).toHaveClass('outline-button--dark');

        // Si torna su
        act(() => notify?.(true));
        expect(header()).not.toHaveClass('is-solid');
    });
});

describe('Navbar fuori dalla Home: solo il logo', () => {
    it.each(['/about', '/progetti', '/studio', '/contatti', '/party'])('su %s l\'header ha solo il logo', route => {
        renderWithRouter(<Navbar />, { route });

        const links = within(header()).getAllByRole('link');
        expect(links).toHaveLength(1);
        expect(links[0]).toHaveAttribute('href', '/');
        expect(within(header()).queryByRole('button')).not.toBeInTheDocument();
        expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
        expect(header()).toHaveClass('is-minimal');
    });

    it('non diventa mai la barra fissa: non c\'è il sentinel', () => {
        const { container } = renderWithRouter(<Navbar />, { route: '/about' });

        expect(container.querySelector('.site-header__sentinel')).toBeNull();
        expect(header()).not.toHaveClass('is-solid');
    });
});
