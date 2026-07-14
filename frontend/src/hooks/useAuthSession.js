import { useCallback, useState, useRef, useEffect } from 'react';

import { getUserCurrent } from '@/api/UserApi';

function getStoredAuth() {
    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('token');

    return { savedUser, savedToken };
}

export function useAuthSession() {

    const stored = getStoredAuth();
    
    const [user, setUser] = useState(stored.user);
    const [token, setToken] = useState(stored.token);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const userRef = useRef(user);
    const tokenRef = useRef(token);

    useEffect(() => {
        userRef.current = user;
    }, [user]);

    useEffect(() => {
        tokenRef.current = token;
    }, [token]);

    const persistUser = useCallback((currentUser) => {
        if (currentUser) {
            localStorage.setItem('user', JSON.stringify(currentUser));
        }
    }, []);

    const login = useCallback(async (userData, authToken) => {

        const freshUser = await getUserCurrent(userData.id, authToken);

        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', authToken);

        setError(null);
        setToken(authToken);
        setUser(freshUser);
        persistUser(freshUser);

        return freshUser;

    }, [persistUser]);

    const logout = useCallback(() => {

        localStorage.removeItem('user');
        localStorage.removeItem('token');

        setUser(null);
        setToken(null);
        setError(null);

    }, []);

    const refreshUser = useCallback(async () => {
        const currentUser = userRef.current;
        const currentToken = tokenRef.current;

        if (!currentUser || !currentToken) return null;

        try {
            const freshUser = await getUserCurrent(currentUser.id, currentToken);

            setUser(freshUser);
            persistUser(freshUser);

            return freshUser;

        } catch (err) {

            if (err.status === 401) {
                logout(); // Déconnexion immédiate si le token est expiré
            }

            return null;
        }
    }, [persistUser, logout]);

    const initializeFromStorage = useCallback(async () => {

        const { savedUser, savedToken } = getStoredAuth();

        if (!savedUser || !savedToken) {
            setUser(null);
            setToken(null);
            setLoading(false);
            return null;
        }

        try {
            const parsedUser = JSON.parse(savedUser);

            setUser(parsedUser);
            setToken(savedToken);
            persistUser(parsedUser);

            try {
                const freshUser = await getUserCurrent(parsedUser.id, savedToken);

                setUser(freshUser);
                persistUser(freshUser);

                return freshUser;

            } catch (refreshError) {

                if (refreshError.status === 401) {
                    logout(); // Déconnexion immédiate si le token est expiré
                }
                
                return parsedUser;
            }
        } catch (err) {
            let message;

            switch (err.message) {
                case 'Failed to fetch':
                    message = 'Impossible de se connecter au serveur.';
                    break;

                case 'SERVER_ERROR':
                    message = 'Le serveur a rencontré un problème.';
                    break;

                default:
                    message = 'Une erreur inattendue est survenue.';
            }

            setError(message);
            logout();
            return null;
        } finally {
            setLoading(false);
        }
    }, [logout, persistUser]);

    return {
        user,
        setUser,
        token,
        setToken,
        loading,
        setLoading,
        error,
        setError,
        login,
        logout,
        refreshUser,
        initializeFromStorage,
    };
}
