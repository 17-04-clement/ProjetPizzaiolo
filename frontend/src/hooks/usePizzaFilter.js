import { useMemo, useState } from 'react';

export function usePizzaFilter(pizzas, initialSearch = "", initialSort = "FilterName1") {

    const [search, setSearch] = useState(initialSearch);
    const [sortOption, setSortOption] = useState(initialSort);

    const sortPizzas = (list, option) => {
        const sorted = [...list];

        switch (option) {
            case "FilterName2":
                return sorted.sort((a, b) => a.name.localeCompare(b.name));

            case "FilterName3":
                return sorted.sort((a, b) => b.name.localeCompare(a.name));

            case "FilterPrice1":
                return sorted.sort((a, b) => a.price - b.price);

            case "FilterPrice2":
                return sorted.sort((a, b) => b.price - a.price);

            case "FilterGluten1":
                return sorted.filter(p => p.containsGluten === true);

            case "FilterGluten2":
                return sorted.filter(p => p.containsGluten === false);

            default:
                return sorted;
        }
    };

    const filteredPizzas = useMemo(() => {
        let result = [...pizzas];

        if (search) {
            result = result.filter(p =>
                p.name.toLowerCase().includes(search.toLowerCase())
            );
        }

        result = sortPizzas(result, sortOption);

        return result;
    }, [pizzas, search, sortOption]);

    return {
        filteredPizzas,
        search,
        sortOption,
        setSearch,
        setSortOption,
    };
}
