import { useEffect, useState } from 'react';

import MainUserHome from '@/components/ui/user/MainUserHome';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';

import { useAuth } from '@/hooks/useAuth';

import { getPizzaOfTheDay } from '@/api/PizzaApi';

function ServiceMainUserHome() {

    const { 
        user,
        pizzasFavorite,
        pizzasFavoriteError,
        pizzasFavoriteLoading,
        loadPizzasFavorite,
    } = useAuth();

    const [pizzaDuJour, setPizzaDuJour] = useState(null);
    const [pizzaDuJourError, setPizzaDuJourError] = useState(null);
    const [pizzaDuJourLoading, setPizzaDuJourLoading] = useState(true);

    useEffect(() => {
        const loadPizzaDay = async () => {
            try {
                const pizza = await getPizzaOfTheDay();
                setPizzaDuJour(pizza);
                setPizzaDuJourError(null);
            } catch (error) {
                setPizzaDuJourError(
                    error.message || 'Impossible de charger la pizza du jour.'
                );
            } finally {
                setPizzaDuJourLoading(false);
            }
        };

        loadPizzaDay();
    }, []);

    useEffect(() => {
        if (!user) {
            return;
        }

        loadPizzasFavorite();
    }, [user, loadPizzasFavorite]);

        if (pizzaDuJourLoading && pizzasFavoriteLoading) {
        return (
            <LoadingOrErrorPage
                textHeader="Chargement..."
                textP="Chargement de la pizza du jour..."
            />
        );
    }

    if (!user) {
        return null;
    }

    if (pizzaDuJourError && pizzasFavoriteError) {
        return (
            <LoadingOrErrorPage
                textHeader="Erreur"
                textP={pizzaDuJourError}
            />
        );
    }

    if (!pizzaDuJour) {
        return (
            <LoadingOrErrorPage
                textHeader="Pas de pizza"
                textP="Aucune pizza du jour disponible."
            />
        );
    }

    return (
        <>
            <MainUserHome 
                pizzaDuJour={pizzaDuJour} 
                pizzasFavorite={pizzasFavorite}
                pizzasFavoriteLoading={pizzasFavoriteLoading}
                pizzasFavoriteError={pizzasFavoriteError}
            /> 
        </>
    );
}

export default ServiceMainUserHome;
