// Editor dei crediti di un progetto (TASK-010): una lista di righe «ruolo + nome»
// con «Aggiungi credito» e «Rimuovi» su ogni riga. Non salva niente: passa la lista nuova a onChange.
import { useState } from 'react';
import { newCreditRow, type CreditRow } from './projectForm';

interface CreditsEditorProps {
    credits: CreditRow[];
    onChange: (credits: CreditRow[]) => void;
}

export default function CreditsEditor({ credits, onChange }: CreditsEditorProps) {
    // La riga aggiunta per ultima: riceve il focus appena compare, così si scrive subito il ruolo
    const [addedKey, setAddedKey] = useState<string | null>(null);

    const updateRow = (key: string, field: 'role' | 'name', value: string) => {
        onChange(credits.map(row => (row.key === key ? { ...row, [field]: value } : row)));
    };

    const addRow = () => {
        const row = newCreditRow();
        setAddedKey(row.key);
        onChange([...credits, row]);
    };

    const removeRow = (key: string) => {
        onChange(credits.filter(row => row.key !== key));
    };

    return (
        <fieldset className="admin-credits">
            <legend className="admin-field__label">Crediti</legend>
            <p className="admin-field__hint">
                Chi ha lavorato all'evento: un ruolo (es. Location, Fiori, Abito) e un nome per riga. Le righe vuote non si salvano.
            </p>

            {credits.length === 0 && <p className="admin-credits__empty">Nessun credito.</p>}

            {credits.length > 0 && (
                <ol className="admin-credits__list">
                    {credits.map((row, index) => (
                        <li key={row.key} className="admin-credits__row">
                            <input
                                type="text"
                                className="admin-input"
                                aria-label={`Ruolo del credito ${index + 1}`}
                                placeholder="Ruolo"
                                value={row.role}
                                onChange={e => updateRow(row.key, 'role', e.target.value)}
                                // autoFocus agisce solo quando la riga compare: le righe già presenti non rubano il focus
                                autoFocus={row.key === addedKey}
                            />
                            <input
                                type="text"
                                className="admin-input"
                                aria-label={`Nome del credito ${index + 1}`}
                                placeholder="Nome"
                                value={row.name}
                                onChange={e => updateRow(row.key, 'name', e.target.value)}
                            />
                            <button
                                type="button"
                                className="admin-button admin-button--quiet"
                                aria-label={`Rimuovi il credito ${index + 1}`}
                                onClick={() => removeRow(row.key)}
                            >
                                Rimuovi
                            </button>
                        </li>
                    ))}
                </ol>
            )}

            <button type="button" className="admin-button" onClick={addRow}>
                + Aggiungi credito
            </button>
        </fieldset>
    );
}
