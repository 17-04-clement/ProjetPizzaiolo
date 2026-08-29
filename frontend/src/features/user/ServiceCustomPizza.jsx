import { useState, useEffect } from 'react';

import CustomPizzaUser from '@/components/ui/user/CustomPizzaUser';
import Modal from '@/components/ui/Modal';
import DeleteCustomPizza from '@/components/ui/pizza/DeleteCustomPizza';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';

import { useAuth } from '@/hooks/useAuth';

import { removeCustomPizza } from '@/api/CustomPizzaApi'

import { formatDate } from '@/utils/helpers';

function ServiceCustomPizza() {

    const {
        user,
        token,
        loadCustomPizzas,
        customPizzas,
        customPizzasLoading,
        customPizzasError,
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

    return (
        <>
            <CustomPizzaUser customPizzas={customPizzas} onDeleteRequest={handleOpenDeleteModal} formatDate={formatDate} />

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
