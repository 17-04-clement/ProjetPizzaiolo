import { useCallback, useState } from 'react';

import { getUsers, updateUser } from '@/api/UserApi';

export function useUserManagement(token, user, refreshUser) {
    const [users, setUsers] = useState([]);
    const [usersError, setUsersError] = useState(null);

    const loadUsers = useCallback(async () => {
        if (!token || !user || user.role !== 'Admin') {
            setUsers([]);
            return [];
        }

        try {
            const allUsers = await getUsers(token);
            setUsers(allUsers);
            setUsersError(null);
            return allUsers;
        } catch (err) {
            const message = err.message || 'Impossible de charger les utilisateurs.';
            setUsersError(message);
            return [];
        }
    }, [token, user]);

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
        setUsers,
        loadUsers,
        updateUserProfile,
    };
}
