import { useState } from 'react';

import SearchPizza from '@/components/ui/pizza/SearchPizza';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';

import { useAuth } from '@/hooks/useAuth';
import { deletePizza } from '@/api/PizzaApi';

function ServiceSearchPizza({ isAdmin }) {

    const [isOpen, setIsOpen] = useState(false);
    const [styleModalCotent, setStyleModalContent] = useState("");
    const [actionModal, setActionModal] = useState("");
    const [pizzaSelected, setPizzaSelected] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        token,
        pizzasError, 
        pizzasLoading, 
        updateURL,
        setSortOption,
        setSearch,
        setGlutenFilter,
        sortOption,
        glutenFilter,
        search,
        filteredPizzas,
        loadPizzas,
    } = useAuth();

    const handleSearch = (e) => {
        const value = e.target.value;

        setSearch(value);
        updateURL(value, sortOption, glutenFilter);
    };

    const handleSortChange = (e) => {
        const value = e.target.value;

        setSortOption(value);
        updateURL(search, value, glutenFilter);
    };

    const handleGlutenFilterChange = (value) => {
        setGlutenFilter(value);
        updateURL(search, sortOption, value);
    };

    const handleResetFilters = () => {
        setSearch("");
        setSortOption("FilterDefault");
        setGlutenFilter("All");
        updateURL("", "FilterDefault", "All");
    };

    const handleClick = (pizza, action, style) => {
        setIsSubmitting(false);
        setIsOpen(true);
        setPizzaSelected(pizza);
        setStyleModalContent(style);
        setActionModal(action);
    };

    const handleClose = () => {
        setIsOpen(false);
    };

    const handleSubmitDelete = async (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        setIsSubmitting(true);

        try {
            await deletePizza(pizzaSelected.id, token);

            await loadPizzas();

            handleClose();

        } catch {
            setActionModal("errorServer");

        } finally {
            setIsSubmitting(false);
        }
    };

    if (pizzasLoading) {
        return (
            <LoadingOrErrorPage 
                textHeader={"Chargement des pizzas"}
                textP={"Veuillez patientez pendant le chargement des pizzas..."}
            />
        );
    }

    if (pizzasError) {
        return (
            <LoadingOrErrorPage 
                textHeader={"Erreur du serveur"} 
                textP={pizzasError}
            />
        );
    }
    
    if(isAdmin){
        return (
            <SearchPizza
                filteredPizzas={filteredPizzas}
                search={search}
                sortOption={sortOption}
                glutenFilter={glutenFilter}
                handleSortChange={handleSortChange}
                handleSearch={handleSearch}
                handleGlutenFilterChange={handleGlutenFilterChange}
                handleResetFilters={handleResetFilters}
                isAdmin={isAdmin}
                isOpen={isOpen}
                actionModal={actionModal}
                handleClose={handleClose}
                styleModalCotent={styleModalCotent}
                pizzaSelected={pizzaSelected}
                handleSubmitDelete={handleSubmitDelete}
                handleClick={handleClick}
                isSubmitting={isSubmitting}
            />
        );
    } else {
        return (
            <SearchPizza 
                filteredPizzas={filteredPizzas}
                search={search}
                sortOption={sortOption}
                glutenFilter={glutenFilter}
                handleSortChange={handleSortChange}
                handleSearch={handleSearch}
                handleGlutenFilterChange={handleGlutenFilterChange}
                handleResetFilters={handleResetFilters}
                isAdmin={isAdmin}
            />
        );
    }
}

export default ServiceSearchPizza;
