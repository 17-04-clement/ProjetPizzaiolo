import { useState } from 'react';

import SearchPizza from '@/components/ui/pizza/SearchPizza';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';

import { useAuth } from '@/hooks/useAuth';
import { deletePizza } from '@/api/PizzaApi';
import { addFavoritePizza } from '@/api/FavoritePizzaApi';

function ServiceSearchPizza({ isAdmin, isUserConnected }) {

    const [isOpen, setIsOpen] = useState(false);
    const [styleModalCotent, setStyleModalContent] = useState("");
    const [actionModal, setActionModal] = useState("");
    const [pizzaSelected, setPizzaSelected] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [favoriteStatus, setFavoriteStatus] = useState(null);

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
        loadPizzasFavorite,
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
        setFavoriteStatus(null);
        setIsOpen(true);
        setPizzaSelected(pizza);
        setStyleModalContent(style);
        setActionModal(action);
    };

    const handleClose = () => {
        setIsOpen(false);
        setFavoriteStatus(null);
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
            await loadPizzasFavorite();

            handleClose();

        } catch {
            setActionModal("errorServer");

        } finally {
            setIsSubmitting(false);
        }
    };

    const handleAddFavorite = async (pizza, event) => {
        if (event?.preventDefault) {
            event.preventDefault();
        }

        if (isSubmitting || !pizza?.id) {
            return;
        }

        setIsSubmitting(true);
        setFavoriteStatus(null);

        try {
            const result = await addFavoritePizza(pizza.id, token);

            if (result?.success === false) {
                setFavoriteStatus({
                    type: 'error',
                    message: 'Cette pizza est déjà dans vos favoris.'
                });
                return;
            }

            await loadPizzasFavorite();
            setFavoriteStatus({
                type: 'success',
                message: 'Pizza ajoutée à vos favoris.'
            });

        } catch (err) {
            const message = err?.message || 'Une erreur inattendue est survenue.';

            if (message.includes('déjà dans vos favoris')) {
                setFavoriteStatus({
                    type: 'error',
                    message: 'Cette pizza est déjà dans vos favoris.'
                });
                return;
            }

            setActionModal('errorServer');
        } finally {
            setIsSubmitting(false);
        }
    }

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

    const toggleSort = (ascOption, descOption) => {
        const value = sortOption === ascOption ? descOption : ascOption;
        handleSortChange({ target: { value } });
    };

    const getSortIcon = (ascOption, descOption) => {
        if (sortOption === ascOption) return "▲";
        if (sortOption === descOption) return "▼";
        return "▲/▼";
    };

    const getTitleTextSort = (ascOption, descOption) => {
        if (sortOption === ascOption) return "Trié par ordre croissant";
        if (sortOption === descOption) return "Trié par ordre décroissant";
        return "Trié par défaut";
    };

    const formatDate = (value) => {
        if (!value) return "";
        const date = new Date(value);
        return isNaN(date.getTime()) ? "" : date.toLocaleDateString('fr-FR');
    };
    
    if(isAdmin){
        return (
            <SearchPizza
                filteredPizzas={filteredPizzas}
                search={search}
                glutenFilter={glutenFilter}
                handleSearch={handleSearch}
                handleGlutenFilterChange={handleGlutenFilterChange}
                handleResetFilters={handleResetFilters}
                isAdmin={isAdmin}
                isUserConnected={isUserConnected}
                isOpen={isOpen}
                actionModal={actionModal}
                handleClose={handleClose}
                styleModalCotent={styleModalCotent}
                pizzaSelected={pizzaSelected}
                handleSubmitDelete={handleSubmitDelete}
                handleClick={handleClick}
                isSubmitting={isSubmitting}
                handleAddFavorite={handleAddFavorite}
                favoriteStatus={favoriteStatus}
                toggleSort={toggleSort}
                getSortIcon={getSortIcon}
                getTitleTextSort={getTitleTextSort}
                formatDate={formatDate}
            />
        );
    } if(isUserConnected){
        return (
            <SearchPizza 
                filteredPizzas={filteredPizzas}
                search={search}
                glutenFilter={glutenFilter}
                handleSearch={handleSearch}
                handleGlutenFilterChange={handleGlutenFilterChange}
                handleResetFilters={handleResetFilters}
                isAdmin={isAdmin}
                isUserConnected={isUserConnected}
                isOpen={isOpen}
                actionModal={actionModal}
                handleClose={handleClose}
                styleModalCotent={styleModalCotent}
                pizzaSelected={pizzaSelected}
                handleAddFavorite={handleAddFavorite}
                handleClick={handleClick}
                isSubmitting={isSubmitting}
                favoriteStatus={favoriteStatus}
                toggleSort={toggleSort}
                getSortIcon={getSortIcon}
                getTitleTextSort={getTitleTextSort}
                formatDate={formatDate}
            />
        );
    } else {
        return (
            <SearchPizza 
                filteredPizzas={filteredPizzas}
                search={search}
                glutenFilter={glutenFilter}
                handleSearch={handleSearch}
                handleGlutenFilterChange={handleGlutenFilterChange}
                handleResetFilters={handleResetFilters}
                isAdmin={isAdmin}
                toggleSort={toggleSort}
                getSortIcon={getSortIcon}
                getTitleTextSort={getTitleTextSort}
                formatDate={formatDate}
            />
        );
    }
}

export default ServiceSearchPizza;
