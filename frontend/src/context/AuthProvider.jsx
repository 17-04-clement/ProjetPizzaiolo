import { useEffect, useRef } from 'react';

import { AuthContext } from './AuthContext';
import { useAuthSession } from '@/hooks/useAuthSession';
import { useUserManagement } from '@/hooks/useUserManagement';
import { usePizzaManagement } from '@/hooks/usePizzaManagement';
import { useFavoritePizzaManagement } from '@/hooks/useFavoritePizzaManagement';
import { useCustomPizzaManagement } from '@/hooks/useCustomPizzaManagement';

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
        usersLoading,
        loadUsers,
        updateUserProfile,
        updateURLUserSearch,
        setSortUserOption,
        setSearchUser,
        setGenderFilter,
        setRoleFilter,
        sortUserOption,
        searchUser,
        genderFilter,
        roleFilter,
        filteredUsers,
    } = useUserManagement(token, user, refreshUser, logout);

    const {
        pizzas,
        pizzasError,
        pizzasLoading,
        loadPizzas,
        updateURL,
        setSortOption,
        setSearch,
        setGlutenFilter,
        sortOption,
        search,
        glutenFilter,
        filteredPizzas,
    } = usePizzaManagement();

    const {
        pizzasFavorite,
        pizzasFavoriteError,
        pizzasFavoriteLoading,
        loadPizzasFavorite,
        updateURLFavorite,
        setSearchFavorite,
        setSortOptionFavorite,
        setGlutenFilterFavorite,
        sortOptionFavorite,
        searchFavorite,
        glutenFilterFavorite,
        filteredFavoritePizzas,
    } = useFavoritePizzaManagement(token, user);

    const {
        customPizzas,
        customPizzasLoading,
        customPizzasError,
        loadCustomPizzas,
        loadAllCustomPizzasUsers,
        updateURLCustom,
        setSearchCustom,
        setSortOptionCustom,
        setGlutenFilterCustom,
        sortOptionCustom,
        searchCustom,
        glutenFilterCustom,
        filteredCustomPizzas,
    } = useCustomPizzaManagement(token, user);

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
        if (loading) {
            return;
        }

        if (!token || !user || user.role !== 'Admin') {
            return;
        }

        loadUsers();
    }, [loading, loadUsers, token, user]);

    useEffect(() => {
        if (loading) {
            return;
        }
        
        loadPizzas();
    }, [loading, loadPizzas]);

    useEffect(() => {
        if (loading) {
            return;
        }
        
        if (!token || !user) {
            return;
        }

        loadPizzasFavorite();
    }, [loading, token, user, loadPizzasFavorite]);

    useEffect(() => {
        if (loading) {
            return;
        }

        if(!token || !user) {
            return;
        }

        loadCustomPizzas();
        loadAllCustomPizzasUsers();
    }, [loading, token, user, loadCustomPizzas, loadAllCustomPizzasUsers]);

    const loginWithContext = async (userData, authToken) => {
        try {
            const freshUser = await login(userData, authToken);

            if (freshUser?.role === 'Admin') {
                await loadUsers();
            }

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
        setSortOption("FilterDefault");

        setSearchUser("");
        setSortUserOption("FilterDefault");
        setUser(null);
        
        logout();
    };

    return (
        <AuthContext.Provider value={{
            // useAuth
            token,
            loading,
            error,
            user,
            refreshUser,
            login: loginWithContext,
            logout: logoutWithContext,

            // useUserManagement
            users,
            usersError,
            usersLoading,
            loadUsers,
            updateURLUserSearch,
            setSortUserOption,
            setSearchUser,
            setGenderFilter,
            setRoleFilter,
            sortUserOption,
            searchUser,
            genderFilter,
            roleFilter,
            filteredUsers,
            updateUserProfile,

            // usePizzaManagement
            pizzas,
            pizzasError,
            pizzasLoading,
            loadPizzas,
            updateURL,
            setSortOption,
            setSearch,
            setGlutenFilter,
            sortOption,
            search,
            glutenFilter,
            filteredPizzas,

            // usePizzaFavoriteManagement
            pizzasFavorite,
            pizzasFavoriteError,
            pizzasFavoriteLoading,
            loadPizzasFavorite,
            updateURLFavorite,
            setSortOptionFavorite,
            setSearchFavorite,
            setGlutenFilterFavorite,
            sortOptionFavorite,
            searchFavorite,
            glutenFilterFavorite,
            filteredFavoritePizzas,

            // useCustomPizzaManagement
            customPizzas,
            customPizzasError,
            customPizzasLoading,
            loadCustomPizzas,
            loadAllCustomPizzasUsers,
            updateURLCustom,
            setSearchCustom,
            setSortOptionCustom,
            setGlutenFilterCustom,
            sortOptionCustom,
            searchCustom,
            glutenFilterCustom,
            filteredCustomPizzas,
        }}>
            {children}
        </AuthContext.Provider>
    );
}
