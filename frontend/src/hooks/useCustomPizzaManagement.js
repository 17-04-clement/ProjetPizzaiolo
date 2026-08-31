import { useCallback, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { getAllCustomPizzas, getAllUsersCustomPizzas } from '@/api/CustomPizzaApi';

import { useCustomPizzaFilter } from '@/hooks/useCustomPizzaFilter';

export function useCustomPizzaManagement(token, user) {

    const [customPizzas, setCustomPizzas] = useState([]);
    const [customPizzasLoading, setCustomPizzasLoading] = useState(true);
    const [customPizzasError, setCustomPizzasError] = useState(null);
    const [searchParams, setSearchParams] = useSearchParams();

    const {
        filteredCustomPizzas,
        searchCustom,
        sortOptionCustom,
        glutenFilterCustom,
        setSearchCustom,
        setSortOptionCustom,
        setGlutenFilterCustom,
    } = useCustomPizzaFilter(
        customPizzas,
        searchParams.get("search") || "",
        searchParams.get("sort") || "FilterDefault",
        searchParams.get("gluten") || "All"
    );

    const loadCustomPizzas = useCallback(async () => {

        if (!token || !user) {
            setCustomPizzas([]);
            setCustomPizzasLoading(null);
            setCustomPizzasError(false);
            return [];
        }

        setCustomPizzasLoading(true);
        setCustomPizzas([]);

        try {
            const allCustomPizzas = await getAllCustomPizzas(token);

            setCustomPizzas(allCustomPizzas ?? []);
            setCustomPizzasError(null);

            return allCustomPizzas ?? [];

        } catch (err) {
            const rawMessage = err?.message || "";

            let message = rawMessage;

            if (!message || message === "Failed to fetch") {
                message = "Impossible de se connecter au serveur.";
            } else if (message === "SERVER_ERROR") {
                message = "Le serveur a rencontré un problème.";
            }

            setCustomPizzasError(message || "Une erreur inattendue est survenue.");
            return [];
        } finally {
            setCustomPizzasLoading(false);
        }

    }, [token, user]);

    const loadAllCustomPizzasUsers = useCallback(async () => {

        if (!token || !user) {
            setCustomPizzas([]);
            setCustomPizzasLoading(null);
            setCustomPizzasError(false);
            return [];
        }

        setCustomPizzasLoading(true);
        setCustomPizzas([]);

        try {
            const allUsersCustomPizzas = await getAllUsersCustomPizzas(token);

            setCustomPizzas(allUsersCustomPizzas ?? []);
            setCustomPizzasError(null);

            return allUsersCustomPizzas ?? [];

        } catch (err) {
            const rawMessage = err?.message || "";

            let message = rawMessage;

            if (!message || message === "Failed to fetch") {
                message = "Impossible de se connecter au serveur.";
            } else if (message === "SERVER_ERROR") {
                message = "Le serveur a rencontré un problème.";
            }

            setCustomPizzasError(message || "Une erreur inattendue est survenue.");
            return [];
        } finally {
            setCustomPizzasLoading(false);
        }

    }, [token, user])

    const updateURLCustom = (newSearch, newSort, newGluten) => {
        const params = {};

        if (newSearch) params.search = newSearch;
        if (newSort && newSort !== "FilterDefault") params.sort = newSort;
        if (newGluten && newGluten !== "All") params.gluten = newGluten;

        setSearchParams(params);
    };

    return {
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
    };
}
