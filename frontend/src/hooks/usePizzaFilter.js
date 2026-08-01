import { useMemo, useState } from 'react';

export function usePizzaFilter(pizzas, initialSearch = "", initialSort = "FilterDefault", initialGlutenFilter = "All") {

    const [search, setSearch] = useState(initialSearch);
    const [sortOption, setSortOption] = useState(initialSort);
    const [glutenFilter, setGlutenFilter] = useState(initialGlutenFilter);

    const sortPizzas = (list, option) => {
        
        const sorted = [...list];

        switch (option) {

            case "FilterName1":
                return sorted.sort((a,b) => a.name.localeCompare(b.name));

            case "FilterName2":
                return sorted.sort((a, b) => b.name.localeCompare(a.name));

            case "FilterPrice1":
                return sorted.sort((a, b) => a.price - b.price);

            case "FilterPrice2":
                return sorted.sort((a, b) => b.price - a.price);

            case "FilterGluten1":
                return sorted.filter(p => p.containsGluten === true);

            case "FilterGluten2":
                return sorted.filter(p => p.containsGluten === false);

            case "FilterDate1":
                return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

            case "FilterDate2":
                return sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

            default:
                return sorted;
        }
    };

    const filteredPizzas = useMemo(() => {
        
        let result = [...pizzas];

        if (search) {
            result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
        }

        if (glutenFilter === "Yes") {
            result = result.filter(p => p.containsGluten === true);
        } else if (glutenFilter === "No") {
            result = result.filter(p => p.containsGluten === false);
        }

        result = sortPizzas(result, sortOption);

        return result;

    }, [pizzas, search, sortOption, glutenFilter]);

    return {
        filteredPizzas,
        search,
        sortOption,
        glutenFilter,
        setSearch,
        setSortOption,
        setGlutenFilter,
    };
}
