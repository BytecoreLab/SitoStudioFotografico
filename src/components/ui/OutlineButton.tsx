import type { MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cx } from '../../lib/cx';
import './OutlineButton.css';

interface CommonProps {
    children: ReactNode;
    /** colore del contorno e del testo: 'dark' (antracite, sul chiaro e sulla salvia) o 'light' (bianco, su scuro e foto) */
    tone?: 'dark' | 'light';
    className?: string;
}

/** Con `to` porta a un'altra pagina: diventa un link */
interface LinkButtonProps extends CommonProps {
    to: string;
    onClick?: never;
}

/** Con `onClick` fa un'azione nella pagina: diventa un vero <button> */
interface ActionButtonProps extends CommonProps {
    onClick: MouseEventHandler<HTMLButtonElement>;
    to?: never;
}

/** O l'uno o l'altro, mai tutti e due: TypeScript lo controlla */
export type OutlineButtonProps = LinkButtonProps | ActionButtonProps;

/**
 * Pulsante a contorno sottile, angoli vivi, alto almeno 48 px; al passaggio si riempie.
 *
 *   <OutlineButton to="/contatti">Verifica la disponibilità</OutlineButton>
 *   <OutlineButton onClick={apriMenu} tone="light">Menu</OutlineButton>
 */
export default function OutlineButton(props: OutlineButtonProps) {
    const { children, tone = 'dark', className } = props;
    const classes = cx('outline-button', `outline-button--${tone}`, className);

    // Un link per andare da qualche parte, un pulsante per fare qualcosa:
    // così tastiera e screen reader si comportano come la persona si aspetta.
    if (props.to !== undefined) {
        return <Link to={props.to} className={classes}>{children}</Link>;
    }

    return (
        <button type="button" className={classes} onClick={props.onClick}>
            {children}
        </button>
    );
}
