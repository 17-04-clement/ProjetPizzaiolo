import Footer from '@/components/layouts/Footer';
import Header from '@/components/layouts/Header';

import ServiceSearchPizza from '@/features/pizza/ServiceSearchPizza';

function PizzaSearchPage() {

    return (
        <>
            <Header 
                text="Recherche de pizzas"
                titleLink={"Retour au tableau de bord"}
                to={"/"}
            />

            <main className="collection-page">

                <ServiceSearchPizza 
                    isUserConnected={false}
                    isAdmin={false} 
                />

            </main>

            <Footer />
        </>
    );
}

export default PizzaSearchPage;
