import { Link } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import ServiceSearchPizza from '@/features/pizza/ServiceSearchPizza';

function PizzaAdminManagePizzaPage() {

    return(
        <>
            <Header 
                text="Gestion des pizzas"
                titleLink={"Retour au tableau de bord"}
                to={"/dashboard"} >

                <div className="pizzaButtonAddContainer">

                    <Link title={"Ajouter une nouvelle pizza"} className="pizzaButton pizzaButtonAdd" to={"/dashboard/pizzas/new"}> Ajouter une nouvelle pizza </Link>

                </div>

            </Header>

            <main className="pizzaSearchPage">

                <ServiceSearchPizza isAdmin={true} />

            </main>

            <Footer />
        </>
    );
}

export default PizzaAdminManagePizzaPage;
