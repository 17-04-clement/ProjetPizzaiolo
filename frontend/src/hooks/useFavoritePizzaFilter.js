import { useMemo, useState } from 'react';

export function useFavoritePizzaFilter(favoritePizzas, initialSearch = "", initialSort = "FilterDefault", initialGlutenFilter = "All") {

    const [searchFavorite, setSearchFavorite] = useState(initialSearch);
    const [sortOptionFavorite, setSortOptionFavorite] = useState(initialSort);
    const [glutenFilterFavorite, setGlutenFilterFavorite] = useState(initialGlutenFilter);

    const sortFavoritePizzas = (list, option) => {
        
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

            default:
                return sorted;
        }
    };

    const filteredFavoritePizzas = useMemo(() => {
        
        let result = [...favoritePizzas];

        if (searchFavorite) {
            result = result.filter(p => p.name.toLowerCase().includes(searchFavorite.toLowerCase()));
        }

        if (glutenFilterFavorite === "Yes") {
            result = result.filter(p => p.containsGluten === true);
        } else if (glutenFilterFavorite === "No") {
            result = result.filter(p => p.containsGluten === false);
        }

        result = sortFavoritePizzas(result, sortOptionFavorite);

        return result;

    }, [favoritePizzas, searchFavorite, sortOptionFavorite, glutenFilterFavorite]);

    return {
        filteredFavoritePizzas,
        searchFavorite,
        sortOptionFavorite,
        glutenFilterFavorite,
        setSearchFavorite,
        setSortOptionFavorite,
        setGlutenFilterFavorite,
    };

}
