import { useState, useEffect } from 'react';

import CustomPizzaUser from '@/components/ui/user/CustomPizzaUser';
import Modal from '@/components/ui/Modal';
import DeleteCustomPizza from '@/components/ui/pizza/DeleteCustomPizza';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';

import { useAuth } from '@/hooks/useAuth';

import { removeCustomPizza } from '@/api/CustomPizzaApi'

import { formatDate } from '@/utils/helpers';

function ServiceCustomPizza() {

    const [selectedPizza, setSelectedPizza] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const {
        user,
        token,
        loadCustomPizzas,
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

    const handleOpenDeleteModal = (pizza) => {
        setSelectedPizza(pizza);
        setIsOpen(true);
    };

    const handleCloseDeleteModal = () => {
        setIsOpen(false);
        setSelectedPizza(null);
    };

    const handleDeleteCustomPizza = async (pizzaId) => {
        if (!pizzaId || isDeleting) {
            return;
        }

        setIsDeleting(true);

        try {
            await removeCustomPizza(pizzaId, token);
            await loadCustomPizzas();
            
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
    
        loadCustomPizzas();
    }, [user, loadCustomPizzas]);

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
            <CustomPizzaUser 
                customPizzas={customPizzas}
                onDeleteRequest={handleOpenDeleteModal}
                filteredCustomPizzas={filteredCustomPizzas}
                searchCustom={searchCustom}
                glutenFilterCustom={glutenFilterCustom}
                handleSearch={handleSearch}
                handleGlutenFilterChange={handleGlutenFilterChange}
                handleResetFilters={handleResetFilters}
                toggleSort={toggleSort}
                getSortIcon={getSortIcon}
                getTitleTextSort={getTitleTextSort}
                formatDate={formatDate}
            />

            <Modal isOpen={isOpen} onClose={handleCloseDeleteModal} styleModalContent="modal-content--delete">
                <DeleteCustomPizza
                    pizzaId={selectedPizza?.id}
                    handleDeleteCustomPizza={handleDeleteCustomPizza}
                    handleClose={handleCloseDeleteModal}
                    isSubmitting={isDeleting}
                />
            </Modal>
        </>
    );

}

export default ServiceCustomPizza;
