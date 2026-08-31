import { useCallback, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { getFavoritePizzas } from '@/api/FavoritePizzaApi';

import { useFavoritePizzaFilter } from '@/hooks/useFavoritePizzaFilter';

export function useFavoritePizzaManagement(token, user) {

    const [pizzasFavorite, setPizzasFavorite] = useState([]);
    const [pizzasFavoriteLoading, setPizzasFavoriteLoading] = useState(true);
    const [pizzasFavoriteError, setPizzasFavoriteError] = useState(null);
    const [searchParams, setSearchParams] = useSearchParams();

    const {
        filteredFavoritePizzas,
        searchFavorite,
        sortOptionFavorite,
        glutenFilterFavorite,
        setSearchFavorite,
        setSortOptionFavorite,
        setGlutenFilterFavorite,
    } = useFavoritePizzaFilter(
        pizzasFavorite,
        searchParams.get("search") || "",
        searchParams.get("sort") || "FilterDefault",
        searchParams.get("gluten") || "All"
    );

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

    const updateURLFavorite = (newSearch, newSort, newGluten) => {
        const params = {};

        if (newSearch) params.search = newSearch;
        if (newSort && newSort !== "FilterDefault") params.sort = newSort;
        if (newGluten && newGluten !== "All") params.gluten = newGluten;

        setSearchParams(params);
    };

    return {
        pizzasFavorite,
        pizzasFavoriteLoading,
        pizzasFavoriteError,
        loadPizzasFavorite,
        updateURLFavorite,
        setSearchFavorite,
        setSortOptionFavorite,
        setGlutenFilterFavorite,
        sortOptionFavorite,
        searchFavorite,
        glutenFilterFavorite,
        filteredFavoritePizzas,
    };
}
