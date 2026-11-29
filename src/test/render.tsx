import type { ReactElement, ReactNode } from 'react';
import { render, type RenderOptions, type RenderResult } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

interface RenderWithRouterOptions extends Omit<RenderOptions, 'wrapper'> {
    /** L'indirizzo da cui parte il router, per esempio '/progetti'. Se manca: '/' */
    route?: string;
}

/**
 * Disegna `ui` dentro un MemoryRouter: un router che tiene l'indirizzo in memoria,
 * senza la barra del browser. Restituisce il risultato di render di Testing Library.
 */
export function renderWithRouter(ui: ReactElement, { route = '/', ...options }: RenderWithRouterOptions = {}): RenderResult {
    const Wrapper = ({ children }: { children: ReactNode }) => (
        <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
    );
    return render(ui, { wrapper: Wrapper, ...options });
}
