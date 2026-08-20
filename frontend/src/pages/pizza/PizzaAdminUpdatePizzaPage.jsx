import { useParams } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';
import NotFoundPage from '@/pages/load-error/NotFoundPage';

import ServiceAdminUpdatePizza from '@/features/pizza/ServiceAdminUpdatePizza';

import { useAuth } from '@/hooks/useAuth';

function PizzaAdminUpdatePizzaPage() {

    const { id } = useParams();
    const { pizzas, pizzasLoading } = useAuth();

    if (pizzasLoading) {
        return (
            <LoadingOrErrorPage
                textHeader="Chargement..."
                textP="Chargement de la pizza..."
            />
        );
    }

    const pizza = pizzas.find((p) => p.id === Number(id));

    if (!pizza) {
        return <NotFoundPage />;
    }

    return (
        <>
            <Header
                text="Modifier une pizza"
                titleLink="Retour à la liste des pizzas"
                to="/dashboard/pizzas/manage"
            />

            <main>

                <ServiceAdminUpdatePizza pizza={pizza} />

            </main>

            <Footer />
        </>
    );
}

export default PizzaAdminUpdatePizzaPage;
