import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import ServiceFavoritePizza from '@/features/user/ServiceFavoritePizza';

function UserFavoritePizzaPage() {

    return (
        <>
            <Header 
                text="Mes pizzas favorites"
                titleLink={"Retour à votre tableau de bord"}
                to={"/dashboard"}
            />

            <main className="pizzaSearchPage">

                <ServiceFavoritePizza />

            </main>

            <Footer />
        </>
    );
}

export default UserFavoritePizzaPage;
