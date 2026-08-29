import { Link } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import ServiceCustomPizza from '@/features/user/ServiceCustomPizza';

import { useAuth } from '@/hooks/useAuth';

function UserCreatedPizzaPage() {

    const { customPizzasLoading, customPizzasError } = useAuth();

    return (
        <>
            <Header 
                text="Mes pizzas créées"
                titleLink={"Retour à votre tableau de bord"}
                to={"/dashboard"} >

                {(!customPizzasError && !customPizzasLoading) &&

                    <div className="button-container--add">

                        <Link title={"Ajouter une nouvelle pizza"} className="default-button default-button--add" to={"/dashboard/pizzas/custom/new"}> Créer une nouvelle pizza customisée </Link>

                    </div>
                }
                
            </Header>

            <main className="collection-page">

                <ServiceCustomPizza />

            </main>

            <Footer />
        </>
    );
}

export default UserCreatedPizzaPage;
