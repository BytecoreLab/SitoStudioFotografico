import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import SocialIcons from './SocialIcons';
import { siteConfig, socialLinks } from '../content/site';

describe('SocialIcons', () => {
    it('senza profili non disegna niente', () => {
        const { container } = render(<SocialIcons links={[]} />);
        expect(container).toBeEmptyDOMElement();
    });

    it('con il siteConfig di oggi (nessun profilo) non disegna niente', () => {
        const { container } = render(<SocialIcons links={socialLinks(siteConfig)} />);
        expect(container).toBeEmptyDOMElement();
    });

    it('con i profili mostra un link per ognuno, in una nuova scheda e sicuro', () => {
        // Indirizzi finti: servono solo al test
        const links = socialLinks({
            ...siteConfig,
            instagramUrl: 'https://www.instagram.com/profilo-di-prova',
            facebookUrl: 'https://www.facebook.com/pagina-di-prova',
        });
        render(<SocialIcons links={links} />);

        const instagram = screen.getByRole('link', { name: /instagram/i });
        expect(instagram).toHaveAttribute('href', 'https://www.instagram.com/profilo-di-prova');
        expect(instagram).toHaveAttribute('target', '_blank');
        expect(instagram).toHaveAttribute('rel', 'noopener noreferrer');
        expect(screen.getByRole('link', { name: /facebook/i })).toHaveAttribute('href', 'https://www.facebook.com/pagina-di-prova');
    });
});
