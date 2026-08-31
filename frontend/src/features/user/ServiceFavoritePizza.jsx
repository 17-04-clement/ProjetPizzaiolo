import { useState, useEffect } from 'react';

import FavoritePizzaUser from '@/components/ui/user/FavoritePizzaUser';
import Modal from '@/components/ui/Modal';
import DeleteFavoritePizza from '@/components/ui/pizza/DeleteFavoritePizza';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';

import { useAuth } from '@/hooks/useAuth';

import { removeFavoritePizza } from '@/api/FavoritePizzaApi';

function ServiceFavoritePizza() {

    const [selectedPizza, setSelectedPizza] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const {
        user,
        token,
        loadPizzasFavorite,
        pizzasFavoriteError, 
        pizzasFavoriteLoading, 
        pizzasFavorite,
        updateURLFavorite,
        setSearchFavorite,
        setSortOptionFavorite,
        setGlutenFilterFavorite,
        sortOptionFavorite,
        searchFavorite,
        glutenFilterFavorite,
        filteredFavoritePizzas,
    } = useAuth();

    const handleSearch = (e) => {
        const value = e.target.value;

        setSearchFavorite(value);
        updateURLFavorite(value, sortOptionFavorite, filteredFavoritePizzas);
    };

    const handleSortChange = (e) => {
        const value = e.target.value;

        setSortOptionFavorite(value);
        updateURLFavorite(searchFavorite, value, glutenFilterFavorite);
    };

    const handleGlutenFilterChange = (value) => {
        setGlutenFilterFavorite(value);
        updateURLFavorite(searchFavorite, sortOptionFavorite, value);
    };

    const handleResetFilters = () => {
        setSearchFavorite("");
        setSortOptionFavorite("FilterDefault");
        setGlutenFilterFavorite("All");
        updateURLFavorite("", "FilterDefault", "All");
    };

    const handleOpenDeleteModal = (pizza) => {
        setSelectedPizza(pizza);
        setIsOpen(true);
    };

    const handleCloseDeleteModal = () => {
        setIsOpen(false);
        setSelectedPizza(null);
    };

    const handleDeleteFavorite = async (pizzaId) => {
        if (!pizzaId || isDeleting) {
            return;
        }

        setIsDeleting(true);

        try {
            await removeFavoritePizza(pizzaId, token);
            await loadPizzasFavorite();
            
            handleCloseDeleteModal();

        } catch (error) {
            console.error("Erreur lors de la suppression de la pizza favorite :", error);
        } finally {
            setIsDeleting(false);
        }
    }

    useEffect(() => {
        if (!user) {
            return;
        }
    
        loadPizzasFavorite();
    }, [user, loadPizzasFavorite]);

    if (pizzasFavoriteLoading) {
        return (
            <LoadingOrErrorPage
                textHeader="Chargement..."
                textP="Chargement de vos pizzas favorites..."
            />
        );
    }

    if (pizzasFavoriteError) {
        return (
            <LoadingOrErrorPage
                textHeader="Erreur"
                textP={pizzasFavoriteError}
            />
        );
    }

    const toggleSort = (ascOption, descOption) => {
        const value = sortOptionFavorite === ascOption ? descOption : ascOption;
        handleSortChange({ target: { value } });
    };

    const getSortIcon = (ascOption, descOption) => {
        if (sortOptionFavorite === ascOption) return "▲";
        if (sortOptionFavorite === descOption) return "▼";
        return "▲/▼";
    };

    const getTitleTextSort = (ascOption, descOption) => {
        if (sortOptionFavorite === ascOption) return "Trié par ordre croissant";
        if (sortOptionFavorite === descOption) return "Trié par ordre décroissant";
        return "Trié par défaut";
    };

    return (
        <>
            <FavoritePizzaUser
                pizzasFavorite={pizzasFavorite}
                filteredFavoritePizzas={filteredFavoritePizzas}
                searchFavorite={searchFavorite}
                onDeleteRequest={handleOpenDeleteModal}
                glutenFilterFavorite={glutenFilterFavorite}
                handleSearch={handleSearch}
                handleGlutenFilterChange={handleGlutenFilterChange}
                handleResetFilters={handleResetFilters}
                toggleSort={toggleSort}
                getSortIcon={getSortIcon}
                getTitleTextSort={getTitleTextSort}
            />

            <Modal isOpen={isOpen} onClose={handleCloseDeleteModal} styleModalContent="modal-content--delete">
                <DeleteFavoritePizza
                    pizzaId={selectedPizza?.id}
                    handleDeleteFavorite={handleDeleteFavorite}
                    handleClose={handleCloseDeleteModal}
                    isSubmitting={isDeleting}
                />
            </Modal>
        </>
    );

}

export default ServiceFavoritePizza;
