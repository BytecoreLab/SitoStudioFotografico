import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';


interface ProtectedRouteProps {
    children: React.ReactNode;
    requireAdmin?: boolean;
}

export default function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
    const [loading, setLoading] = useState(true);
    const [isAllowed, setIsAllowed] = useState(false);

    useEffect(() => {
        const checkAuth = async () => {
            // 1. Controlla se c'è un utente loggato in cache
            const { data: { session } } = await supabase.auth.getSession();

            if (!session) {
                setIsAllowed(false);
                setLoading(false);
                return;
            }

            // 2. Se abbiamo bisogno che sia Admin, controlliamo la tabella profiles
            if (requireAdmin) {
                const { data } = await supabase
                    .from('profiles')
                    .select('role')
                    .eq('id', session.user.id)
                    .single();

                if (data && data.role === 'admin') {
                    setIsAllowed(true);
                } else {
                    setIsAllowed(false); // È loggato, ma non è Admin (Michele)
                }
            } else {
                setIsAllowed(true); // Basta essere loggati (es. ospite Party Corner)
            }
            setLoading(false);
        };

        checkAuth();
    }, [requireAdmin]);

    if (loading) return <div style={{ padding: '5rem', textAlign: 'center' }}>Verifica sicurezza in corso...</div>;
    if (!isAllowed) return <Navigate to="/login" replace />;

    return children; // Se passa i controlli, mostra il componente nascosto!
}
