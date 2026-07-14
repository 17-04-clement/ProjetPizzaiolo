import { useEffect, useRef } from 'react';

import { AuthContext } from './AuthContext';
import { useAuthSession } from '@/hooks/useAuthSession';
import { useUserManagement } from '@/hooks/useUserManagement';
import { usePizzaManagement } from '@/hooks/usePizzaManagement';

export function AuthProvider({ children }) {

    const {
        user,
        setUser,
        token,
        loading,
        setLoading,
        error,
        setError,
        login,
        logout,
        refreshUser,
        initializeFromStorage,
    } = useAuthSession();

    const {
        users,
        usersError,
        loadUsers,
        updateUserProfile,
    } = useUserManagement(token, user, refreshUser);

    const {
        pizzas,
        pizzasError,
        pizzasLoading,
        loadPizzas,
        updateURL,
        setSortOption,
        setSearch,
        sortOption,
        search,
        filteredPizzas,
    } = usePizzaManagement();

    const hasInitializedRef = useRef(false);

    useEffect(() => {
        if (hasInitializedRef.current) {
            return;
        }

        hasInitializedRef.current = true;

        const initAuth = async () => {
            try {
                await initializeFromStorage();
            } catch (err) {
                const message = err.message || 'Une erreur inattendue est survenue.';
                setError(message);
                logout();
            }
        };

        initAuth();
    }, [initializeFromStorage, logout, setError, setLoading]);

    useEffect(() => {
        if (!token || !user || user.role !== 'Admin') {
            return;
        }

        loadUsers();
    }, [loadUsers, token, user]);

    useEffect(() => {

        loadPizzas();
        
    }, [loadPizzas, user]);

    const loginWithContext = async (userData, authToken) => {
        try {
            const freshUser = await login(userData, authToken);
            await loadUsers();
            return freshUser;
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
            throw err;
        }
    };

    const logoutWithContext = () => {
        setSearch("");
        setSortOption("FilterName1");

        logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{
            user,
            users,
            token,
            loading,
            error: error || usersError,
            login: loginWithContext,
            logout: logoutWithContext,
            refreshUser,
            updateUserProfile,
            pizzas,
            pizzasError,
            pizzasLoading,
            loadPizzas,
            updateURL,
            setSortOption,
            setSearch,
            sortOption,
            search,
            filteredPizzas,
        }}>
            {children}
        </AuthContext.Provider>
    );
}
