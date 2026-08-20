import { useState, useEffect } from 'react';

import FavoritePizzaUser from '@/components/ui/user/FavoritePizzaUser';
import Modal from '@/components/ui/Modal';
import DeleteFavoritePizza from '@/components/ui/pizza/DeleteFavoritePizza';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';

import { useAuth } from '@/hooks/useAuth';

import { removeFavoritePizza } from '@/api/FavoritePizzaApi';

function ServiceFavoritePizza() {

    const {
        user,
        token,
        loadPizzasFavorite,
        pizzasFavoriteError, 
        pizzasFavoriteLoading, 
        pizzasFavorite,
    } = useAuth();

    const [selectedPizza, setSelectedPizza] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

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

    return (
        <>
            <FavoritePizzaUser pizzasFavorite={pizzasFavorite} onDeleteRequest={handleOpenDeleteModal} />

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
