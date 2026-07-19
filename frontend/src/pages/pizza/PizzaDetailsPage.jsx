import { useParams } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import PizzaDetails from '@/components/ui/pizza/PizzaDetails';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';
import NotFoundPage from '@/pages/load-error/NotFoundPage';

import { useAuth } from '@/hooks/useAuth';

function PizzaDetailsPage() {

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
                text="Détail de la pizza"
                titleLink={"Retour à la liste de pizzas"}
                to={"/pizzas"}
            />
            
            <main className="pizzaDetailPage">

                <PizzaDetails pizza={pizza} />
            
            </main>

            <Footer />
        </>
    );
}

export default PizzaDetailsPage;
