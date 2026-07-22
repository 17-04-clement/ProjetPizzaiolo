import { useState } from 'react';

import SearchPizza from '@/components/ui/pizza/SearchPizza';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';

import { useAuth } from '@/hooks/useAuth';
import { deletePizza } from '@/api/PizzaApi';

function ServiceSearchPizza({ isAdmin }){

    const [isOpen, setIsOpen] = useState(false);
    const [styleModalCotent, setStyleModalContent] = useState("");
    const [pizzaSelected, setPizzaSelected] = useState(null);

    const {
        token,
        pizzasError, 
        pizzasLoading, 
        updateURL,
        setSortOption,
        setSearch,
        sortOption,
        search,
        filteredPizzas,
        loadPizzas,
    } = useAuth();

    const handleSearch = (e) => {
        const value = e.target.value;

        setSearch(value);
        updateURL(value, sortOption);
    };

    const handleSortChange = (e) => {
        const value = e.target.value;

        setSortOption(value);
        updateURL(search, value);
    };

    const handleClick = (pizza, style) => {
        setIsOpen(true);
        setPizzaSelected(pizza);
        setStyleModalContent(style);
    };

    const handleClose = () => {
        setIsOpen(false);
    };

    const handleSubmitDelete = async (event) => {
        event.preventDefault();

        try {
            await deletePizza(pizzaSelected.id, token);

            await loadPizzas();

            handleClose();

        } catch (e) {
            console.error(e);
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
                textP={"Erreur : " + pizzasError}
            />
        );
    }
    
    if(isAdmin){
        return (
            <SearchPizza
                filteredPizzas={filteredPizzas}
                search={search}
                sortOption={sortOption}
                handleSortChange={handleSortChange}
                handleSearch={handleSearch}
                isAdmin={isAdmin}
                isOpen={isOpen}
                handleClose={handleClose}
                styleModalCotent={styleModalCotent}
                pizzaSelected={pizzaSelected}
                handleSubmitDelete={handleSubmitDelete}
                handleClick={handleClick}
            />
        );
    } else {
        return (
            <SearchPizza 
                filteredPizzas={filteredPizzas}
                search={search}
                sortOption={sortOption}
                handleSortChange={handleSortChange}
                handleSearch={handleSearch}
                isAdmin={isAdmin}
            />
        );
    }
}

export default ServiceSearchPizza;
