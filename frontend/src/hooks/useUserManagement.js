import { useCallback, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { getUsers, updateUser } from '@/api/UserApi';
import { useUserFilter } from '@/hooks/useUserFilter';

export function useUserManagement(token, user, refreshUser, logout) {

    const [users, setUsers] = useState([]);
    const [usersLoading, setusersLoading] = useState(true);
    const [usersError, setUsersError] = useState(null);
    const [searchParams, setSearchParams] = useSearchParams();

    const {
        filteredUsers,
        searchUser,
        sortUserOption,
        genderFilter,
        roleFilter,
        setSearchUser,
        setSortUserOption,
        setGenderFilter,
        setRoleFilter,
    } = useUserFilter(
        users,
        searchParams.get("search") || "",
        searchParams.get("sort") || "FilterDefault",
        searchParams.get("gender") || "All",
        searchParams.get("role") || "All"
    );

    const loadUsers = useCallback(async () => {

        if (!token || !user || user.role !== 'Admin') {
            setUsers([]);
            setUsersError(null);
            setusersLoading(false);
            return [];
        }

        try {
            const allUsers = await getUsers(token);

            setUsers(allUsers);
            setUsersError(null);

            return allUsers;
        } catch (err) {

            if (err?.status === 401) {
                logout?.();
                setUsers([]);
                setUsersError('Votre session a expiré. Veuillez vous reconnecter.');
                return [];
            } 

            let message;

            switch (err.message) {
                case "Failed to fetch":
                    message = "Impossible de se connecter au serveur.";
                    break;

                case "SERVER_ERROR":
                    message = "Le serveur a rencontré un problème.";
                    break;

                default:
                    message = "Une erreur inattendue est survenue.";
            }
            setUsersError(message);

            return [];
        } finally{
            setusersLoading(false);
        }
    }, [token, user, logout]);

    const updateURLUserSearch = (newSearch = searchUser, newSort = sortUserOption, newGender = genderFilter, newRole = roleFilter) => {
        const params = {};

        if (newSearch) params.search = newSearch;
        if (newSort && newSort !== "FilterDefault") params.sort = newSort;
        if (newGender && newGender !== "All") params.gender = newGender;
        if (newRole && newRole !== "All") params.role = newRole;

        setSearchParams(params);
    };

    const updateUserProfile = useCallback(async (data) => {
        if (!token || !user) return;

        try {

            await updateUser(user.id, data, token);
            await refreshUser();
            await loadUsers();

        } catch (err) {
            const message = err.message || 'Impossible de mettre à jour le profil.';
            
            setUsersError(message);

            throw new Error(message, { cause: err });
        }
    }, [loadUsers, refreshUser, token, user]);

    return {
        users,
        usersError,
        usersLoading,
        setUsers,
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
    };
}
