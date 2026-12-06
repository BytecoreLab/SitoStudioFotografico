import { NavLink as RouterNavLink, Link } from 'react-router-dom';
import { navLinks, CONTACT_PATH } from '../content/navigation';
import { siteConfig, socialLinks } from '../content/site';
import { OutlineButton } from './ui';
import SocialIcons from './SocialIcons';
import mainLogo from '../assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Logo/Main Logo (6).png';
import foto1 from '../assets/web/footer-1-sposa-pizzo.jpg';
import foto2 from '../assets/web/footer-2-scarpa-bn.jpg';
import foto3 from '../assets/web/footer-3-sorriso-anello.jpg';
import foto4 from '../assets/web/footer-4-sposo-finestra-bn.jpg';
import foto5 from '../assets/web/footer-5-lampadari.jpg';
import foto6 from '../assets/web/footer-6-ulivi-bn.jpg';
import '../styles/footer.css';

// Le sei miniature del footer (docs/ASSETS.md, «Footer»): copie da 400×600, testi alternativi dal registro.
// Sono foto locali: senza l'API di Instagram il profilo non si può leggere, si collega e basta.
const photos = [
    { src: foto1, alt: 'La sposa in abito di pizzo guarda fuori dalla finestra' },
    { src: foto2, alt: 'La scarpa della sposa sul pavimento a scacchi' },
    { src: foto3, alt: 'La sposa sorride mentre infila un anello' },
    { src: foto4, alt: 'Lo sposo si prepara accanto alla finestra' },
    { src: foto5, alt: 'Lampadari di cristallo sopra il tavolo degli sposi' },
    { src: foto6, alt: 'La sposa di spalle solleva la gonna fra gli ulivi' },
];

// Le pagine legali (le crea TASK-024). Nel riferimento stanno nella barra in fondo.
const legalLinks = [
    { label: 'Cookie', path: '/cookie-policy' },
    { label: 'Privacy', path: '/privacy' },
];

/** Vero se il campo ha un testo: undefined, '' e '   ' contano come vuoti (come in site.ts) */
function isFilled(value: string | undefined): value is string {
    return value !== undefined && value.trim() !== '';
}

/**
 * Il footer di tutte le pagine (riferimento, sezione 18). Fuori dalla Home è l'unica navigazione
 * (ADR-002): per questo collega tutte le pagine di navLinks.
 * Non ha props: legge navLinks e siteConfig. Ciò che in siteConfig è vuoto non compare.
 */
export default function Footer() {
    const socials = socialLinks(siteConfig);
    const instagram = socials.find(link => link.id === 'instagram');
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer on-dark" data-nav-theme="dark">
            <div className="site-footer__main">
                <div className="site-footer__intro">
                    {/* Logo ritagliato sulla scritta (vedi .brand-logo in index.css), come prima */}
                    <span className="brand-logo site-footer__logo">
                        <img src={mainLogo} alt={siteConfig.name} />
                    </span>

                    <nav className="site-footer__nav" aria-label="Pagine del sito">
                        <ul className="site-footer__links">
                            {navLinks.map(link => (
                                <li key={link.path}>
                                    {/* RouterNavLink aggiunge aria-current="page" sulla pagina in cui sei;
                                        end: «/» è attivo solo in Home, non in ogni pagina */}
                                    <RouterNavLink to={link.path} end className="site-footer__link">
                                        {link.label}
                                    </RouterNavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Pulsante e icone sulla stessa riga: il footer resta basso */}
                    <div className="site-footer__actions">
                        <OutlineButton to={CONTACT_PATH} tone="light">
                            Scrivimi
                        </OutlineButton>

                        {/* Le icone di TASK-007, le stesse dell'header: senza profili non disegna niente */}
                        <SocialIcons links={socials} className="site-footer__social" />
                    </div>
                </div>

                <div className="site-footer__gallery">
                    <ul className="site-footer__grid" aria-label="Foto dello studio">
                        {photos.map(photo => (
                            <li key={photo.src} className="site-footer__photo">
                                <img src={photo.src} alt={photo.alt} width={400} height={600} loading="lazy" decoding="async" />
                            </li>
                        ))}
                    </ul>
                    {instagram && (
                        <a
                            href={instagram.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="site-footer__instagram"
                        >
                            Seguimi su Instagram
                            <span className="site-footer__sr-only"> (si apre in una nuova scheda)</span>
                        </a>
                    )}
                </div>
            </div>

            <div className="site-footer__bar">
                <div className="site-footer__bar-inner">
                    <p>
                        &copy; {year} {siteConfig.name}. Tutti i diritti riservati.
                        {isFilled(siteConfig.vatNumber) && <span className="site-footer__vat"> P.IVA {siteConfig.vatNumber}</span>}
                    </p>
                    <nav aria-label="Note legali">
                        <ul className="site-footer__legal">
                            {legalLinks.map(link => (
                                <li key={link.path}>
                                    <Link to={link.path} className="site-footer__link">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </div>
        </footer>
    );
}
