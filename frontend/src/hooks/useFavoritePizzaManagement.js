import { useCallback, useState } from 'react';

import { getFavoritePizzas } from '@/api/FavoritePizzaApi';

export function useFavoritePizzaManagement(token, user) {

    const [pizzasFavorite, setPizzasFavorite] = useState([]);
    const [pizzasFavoriteLoading, setPizzasFavoriteLoading] = useState(true);
    const [pizzasFavoriteError, setPizzasFavoriteError] = useState(null);

    const loadPizzasFavorite = useCallback(async () => {

        if (!token || !user) {
            setPizzasFavorite([]);
            setPizzasFavoriteError(null);
            setPizzasFavoriteLoading(false);
            return [];
        }

        setPizzasFavoriteLoading(true);
        setPizzasFavorite([]);

        try {
            const allPizzasFavorite = await getFavoritePizzas(token);

            setPizzasFavorite(allPizzasFavorite ?? []);
            setPizzasFavoriteError(null);

            return allPizzasFavorite ?? [];

        } catch (err) {
            const rawMessage = err?.message || "";

            let message = rawMessage;

            if (!message || message === "Failed to fetch") {
                message = "Impossible de se connecter au serveur.";
            } else if (message === "SERVER_ERROR") {
                message = "Le serveur a rencontré un problème.";
            }

            setPizzasFavoriteError(message || "Une erreur inattendue est survenue.");
            return [];
        } finally {
            setPizzasFavoriteLoading(false);
        }

    }, [token, user]);

    return {
        pizzasFavorite,
        pizzasFavoriteLoading,
        pizzasFavoriteError,
        setPizzasFavorite,
        loadPizzasFavorite
    };
}
