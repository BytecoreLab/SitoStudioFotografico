// I campi nuovi di un progetto (TASK-010): luogo, data, introduzione, crediti, «in evidenza» e ordine.
// Lo stesso componente serve al caricamento e alla modifica: riceve il modulo e restituisce quello nuovo.
import { useId } from 'react';
import CreditsEditor from './CreditsEditor';
import type { ProjectDetailsForm } from './projectForm';
import '../../styles/admin.css';

interface ProjectDetailsFieldsProps {
    value: ProjectDetailsForm;
    onChange: (value: ProjectDetailsForm) => void;
}

export default function ProjectDetailsFields({ value, onChange }: ProjectDetailsFieldsProps) {
    // useId dà id unici anche se il componente compare due volte nella stessa pagina
    const id = useId();

    // Cambia un solo campo e lascia gli altri come sono
    const set = <K extends keyof ProjectDetailsForm>(field: K, fieldValue: ProjectDetailsForm[K]) => {
        onChange({ ...value, [field]: fieldValue });
    };

    return (
        <div className="admin-details">
            <div className="admin-details__pair">
                <div className="admin-field">
                    <label className="admin-field__label" htmlFor={`${id}-location`}>Luogo</label>
                    <input
                        id={`${id}-location`}
                        type="text"
                        className="admin-input"
                        placeholder="es. Tenuta Pegaso, Caserta"
                        value={value.location}
                        onChange={e => set('location', e.target.value)}
                    />
                </div>
                <div className="admin-field">
                    <label className="admin-field__label" htmlFor={`${id}-date`}>Data dell'evento</label>
                    <input
                        id={`${id}-date`}
                        type="date"
                        className="admin-input"
                        value={value.event_date}
                        onChange={e => set('event_date', e.target.value)}
                    />
                </div>
            </div>

            <div className="admin-field">
                <label className="admin-field__label" htmlFor={`${id}-intro`}>Introduzione</label>
                <p className="admin-field__hint" id={`${id}-intro-hint`}>Il testo che apre la storia del progetto.</p>
                <textarea
                    id={`${id}-intro`}
                    className="admin-input admin-input--area"
                    rows={5}
                    aria-describedby={`${id}-intro-hint`}
                    value={value.intro}
                    onChange={e => set('intro', e.target.value)}
                />
            </div>

            <CreditsEditor credits={value.credits} onChange={credits => set('credits', credits)} />

            <div className="admin-details__pair">
                <div className="admin-field admin-field--switch">
                    <input
                        id={`${id}-featured`}
                        type="checkbox"
                        role="switch"
                        className="admin-switch"
                        checked={value.featured}
                        onChange={e => set('featured', e.target.checked)}
                    />
                    <label className="admin-field__label" htmlFor={`${id}-featured`}>In evidenza in Home</label>
                </div>
                <div className="admin-field">
                    <label className="admin-field__label" htmlFor={`${id}-order`}>Ordine</label>
                    <p className="admin-field__hint" id={`${id}-order-hint`}>Numero più basso, prima nelle liste.</p>
                    <input
                        id={`${id}-order`}
                        type="number"
                        step={1}
                        inputMode="numeric"
                        className="admin-input admin-input--short"
                        aria-describedby={`${id}-order-hint`}
                        value={value.sort_order}
                        onChange={e => set('sort_order', e.target.value)}
                    />
                </div>
            </div>
        </div>
    );
}
