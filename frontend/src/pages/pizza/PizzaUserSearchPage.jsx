import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import ServiceSearchPizza from '@/features/pizza/ServiceSearchPizza';

function PizzaUserSearchPage() {
    
    return (
        <>
            <Header 
                text="Recherche de pizzas"
                titleLink={"Retour à l'accueil"}
                to={"/dashboard"}
            />

            <main className="pizzaSearchPage">
            
                <ServiceSearchPizza isUserConnected={true} isAdmin={false} />

            </main>

            <Footer />
        </>
    );
}

export default PizzaUserSearchPage;
