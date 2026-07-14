import { useCallback, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { getPizzas } from '@/api/PizzaApi';
import { usePizzaFilter } from '@/hooks/usePizzaFilter';

export function usePizzaManagement() {

    const [pizzas, setPizzas] = useState([]);
    const [pizzasLoading, setpizzasLoading] = useState(true);
    const [pizzasError, setPizzasError] = useState(null);
    const [searchParams, setSearchParams] = useSearchParams();

    const {
        filteredPizzas,
        search,
        sortOption,
        setSearch,
        setSortOption
    } = usePizzaFilter(pizzas, searchParams.get("search") || "", searchParams.get("sort") || "FilterName1");

    const loadPizzas = useCallback(async () => {
  
        setPizzas([]);

        try {
            const allPizzas = await getPizzas();

            setPizzas(allPizzas);
            setPizzasError(null);
            
            return allPizzas;
        } catch (err) {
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
            setPizzasError(message);
        } finally{
            setpizzasLoading(false);
        }
    }, []);

    const updateURL = (newSearch, newSort) => {
        const params = {};

        if (newSearch) params.search = newSearch;
        if (newSort && newSort !== "FilterName1") params.sort = newSort;

        setSearchParams(params);
    };

    return {
        pizzas,
        pizzasError,
        pizzasLoading,
        setPizzas,
        loadPizzas,
        updateURL,
        setSortOption,
        setSearch,
        sortOption,
        search,
        filteredPizzas,
    };
}
