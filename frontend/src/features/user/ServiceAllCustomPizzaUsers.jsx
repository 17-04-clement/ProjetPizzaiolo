import { useEffect } from 'react';

import CustomPizzaAllUsers from '@/components/ui/user/CustomPizzaAllUsers';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';

import { useAuth } from '@/hooks/useAuth';

import { formatDate } from '@/utils/helpers';

function ServiceAllCustomPizzaUsers() {

    const {
        user,
        filteredUsers,
        loadAllCustomPizzasUsers,
        customPizzas,
        customPizzasLoading,
        customPizzasError,
        updateURLCustom,
        setSearchCustom,
        setSortOptionCustom,
        setGlutenFilterCustom,
        sortOptionCustom,
        searchCustom,
        glutenFilterCustom,
        filteredCustomPizzas,
    } = useAuth();

    const handleSearch = (e) => {
        const value = e.target.value;

        setSearchCustom(value);
        updateURLCustom(value, sortOptionCustom, glutenFilterCustom);
    };

    const handleSortChange = (e) => {
        const value = e.target.value;

        setSortOptionCustom(value);
        updateURLCustom(searchCustom, value, glutenFilterCustom);
    };

    const handleGlutenFilterChange = (value) => {
        setGlutenFilterCustom(value);
        updateURLCustom(searchCustom, sortOptionCustom, value);
    };

    const handleResetFilters = () => {
        setSearchCustom("");
        setSortOptionCustom("FilterDefault");
        setGlutenFilterCustom("All");
        updateURLCustom("", "FilterDefault", "All");
    };

    useEffect(() => {
        if (!user) {
            return;
        }
    
        loadAllCustomPizzasUsers();
    }, [user, loadAllCustomPizzasUsers]);

        if (customPizzasLoading) {
        return (
            <LoadingOrErrorPage
                textHeader="Chargement..."
                textP="Chargement de vos pizzas créées..."
            />
        );
    }

    if (customPizzasError) {
        return (
            <LoadingOrErrorPage
                textHeader="Erreur"
                textP={customPizzasError}
            />
        );
    }

    const toggleSort = (ascOption, descOption) => {
        const value = sortOptionCustom === ascOption ? descOption : ascOption;
        handleSortChange({ target: { value } });
    };

    const getSortIcon = (ascOption, descOption) => {
        if (sortOptionCustom === ascOption) return "▲";
        if (sortOptionCustom === descOption) return "▼";
        return "▲/▼";
    };

    const getTitleTextSort = (ascOption, descOption) => {
        if (sortOptionCustom === ascOption) return "Trié par ordre croissant";
        if (sortOptionCustom === descOption) return "Trié par ordre décroissant";
        return "Trié par défaut";
    };

    return (
        <>
            <CustomPizzaAllUsers 
                customPizzas={customPizzas}
                filteredUsers={filteredUsers}
                filteredCustomPizzas={filteredCustomPizzas}
                searchCustom={searchCustom}
                glutenFilterCustom={glutenFilterCustom}
                handleSearch={handleSearch}
                handleGlutenFilterChange={handleGlutenFilterChange}
                handleResetFilters={handleResetFilters}
                toggleSort={toggleSort}
                getSortIcon={getSortIcon}
                getTitleTextSort={getTitleTextSort}
                formatDate={formatDate} />
        </>
    );
}

export default ServiceAllCustomPizzaUsers;
