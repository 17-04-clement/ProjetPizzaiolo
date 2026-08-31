import { useMemo, useState } from 'react';

export function useCustomPizzaFilter(customPizzas, initialSearch = "", initialSort = "FilterDefault", initialGlutenFilter = "All") {

    const [searchCustom, setSearchCustom] = useState(initialSearch);
    const [sortOptionCustom, setSortOptionCustom] = useState(initialSort);
    const [glutenFilterCustom, setGlutenFilterCustom] = useState(initialGlutenFilter);

    const sortCustomPizzas = (list, option) => {
        
        const sorted = [...list];

        switch (option) {

            case "FilterName1":
                return sorted.sort((a,b) => a.name.localeCompare(b.name));

            case "FilterName2":
                return sorted.sort((a, b) => b.name.localeCompare(a.name));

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

    const filteredCustomPizzas = useMemo(() => {
        
        let result = [...customPizzas];

        if (searchCustom) {
            result = result.filter(p => p.name.toLowerCase().includes(searchCustom.toLowerCase()));
        }

        if (glutenFilterCustom === "Yes") {
            result = result.filter(p => p.containsGluten === true);
        } else if (glutenFilterCustom === "No") {
            result = result.filter(p => p.containsGluten === false);
        }

        result = sortCustomPizzas(result, sortOptionCustom);

        return result;

    }, [customPizzas, searchCustom, sortOptionCustom, glutenFilterCustom]);

    return {
        filteredCustomPizzas,
        searchCustom,
        sortOptionCustom,
        glutenFilterCustom,
        setSearchCustom,
        setSortOptionCustom,
        setGlutenFilterCustom,
    };

}
