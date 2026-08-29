import { useParams } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';
import NotFoundPage from '@/pages/load-error/NotFoundPage';

import ServiceUpdateCustomPizza from '@/features/pizza/ServiceUpdateCustomPizza';

import { useAuth } from '@/hooks/useAuth';

function PizzaUpdateCustomPage() {

    const { id } = useParams();
    const { customPizzas, customPizzasLoading } = useAuth();

    if (customPizzasLoading) {
        return (
            <LoadingOrErrorPage
                textHeader="Chargement..."
                textP="Chargement de la pizza..."
            />
        );
    }
    
    const customPizza = customPizzas.find((p) => p.id === Number(id));

    if (!customPizza) {
        return <NotFoundPage />;
    }

    return (
        <>
            <Header
                text="Modifier une pizza"
                titleLink="Retour à la gestion des pizzas customisée"
                to="/dashboard/pizzas/custom"
            />

            <main>

                <ServiceUpdateCustomPizza pizza={customPizza} />

            </main>

            <Footer />
        </>
    );

}

export default PizzaUpdateCustomPage;
