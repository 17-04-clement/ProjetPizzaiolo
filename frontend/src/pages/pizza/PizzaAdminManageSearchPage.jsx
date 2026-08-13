import { Link } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import ServiceSearchPizza from '@/features/pizza/ServiceSearchPizza';

import { useAuth } from '@/hooks/useAuth';

function PizzaAdminManageSearchPizzaPage() {

    const { pizzasLoading, pizzasError } = useAuth();

    return(
        <>
            <Header 
                text="Gestion des pizzas"
                titleLink={"Retour au tableau de bord"}
                to={"/dashboard"} >
                    
                {(!pizzasError && !pizzasLoading) &&
                    <div className="pizzaButtonAddContainer">

                        <Link title={"Ajouter une nouvelle pizza"} className="pizzaButton pizzaButtonAdd" to={"/dashboard/pizzas/new"}> Ajouter une nouvelle pizza </Link>

                    </div>
                }

            </Header>

            <main className="pizzaSearchPage">

                <ServiceSearchPizza isUserConnected={true} isAdmin={true} />

            </main>

            <Footer />
        </>
    );
}

export default PizzaAdminManageSearchPizzaPage;
