import { useCallback, useState } from 'react';

import { getUserCurent } from '@/api/UserApi';

function getStoredAuth() {
    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('token');

    return { savedUser, savedToken };
}

function getStoredUser() {
    try {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    } catch {
        return null;
    }
}

export function useAuthSession() {
    const [user, setUser] = useState(() => getStoredUser());
    const [token, setToken] = useState(() => localStorage.getItem('token'));
    const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('token') && localStorage.getItem('user')));
    const [error, setError] = useState(null);

    const persistUser = useCallback((currentUser) => {
        if (currentUser) {
            localStorage.setItem('user', JSON.stringify(currentUser));
        }
    }, []);

    const login = useCallback(async (userData, authToken) => {
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', authToken);

        setError(null);
        setToken(authToken);

        const freshUser = await getUserCurent(userData.id, authToken);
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
        if (!token || !user) return null;

        try {
            const freshUser = await getUserCurent(user.id, token);
            setUser(freshUser);
            persistUser(freshUser);
            return freshUser;
        } catch (err) {
            console.error('Refresh user error:', err);
            return null;
        }
    }, [persistUser, token, user]);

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
                const freshUser = await getUserCurent(parsedUser.id, savedToken);
                setUser(freshUser);
                persistUser(freshUser);
                return freshUser;
            } catch (refreshError) {
                console.warn('Could not refresh stored user:', refreshError);
                return parsedUser;
            }
        } catch (err) {
            let message;
            console.error('Auth init error:', err);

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
