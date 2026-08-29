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
    } = useAuth();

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

    return (
        <>
            <CustomPizzaAllUsers customPizzas={customPizzas} filteredUsers={filteredUsers} formatDate={formatDate} />
        </>
    );
}

export default ServiceAllCustomPizzaUsers;
