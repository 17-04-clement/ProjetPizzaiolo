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
        customPizzas,
        customPizzasLoading,
        customPizzasError,
        loadCustomPizzas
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
            } catch {
                setPizzaDuJourError(
                    'Impossible de se connecter au serveur.'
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

    useEffect(() => {
        if (!user) {
            return;
        }

        loadCustomPizzas();
    }, [user, loadCustomPizzas]);

    if (pizzaDuJourLoading && pizzasFavoriteLoading && customPizzasLoading) {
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

    if (pizzaDuJourError && pizzasFavoriteError && customPizzasError) {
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
                textP="Impossible de récupérer la pizza du jour."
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
                customPizzas={customPizzas}
                customPizzasLoading={customPizzasLoading}
                customPizzasError={customPizzasError}
            /> 
        </>
    );
}

export default ServiceMainUserHome;
