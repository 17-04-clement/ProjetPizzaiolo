import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import ServiceAllCustomPizzaUsers from '@/features/user/ServiceAllCustomPizzaUsers';

function UserCustomPizzasListPage() {

    return(
        <>
            <Header 
                text="Toutes les pizzas créées par les utilisateurs"
                titleLink={"Retour à votre tableau de bord"}
                to={"/dashboard"} 
            />

            <main className="collection-page">

                <ServiceAllCustomPizzaUsers />

            </main>

            <Footer />
        </>
    );
}

export default UserCustomPizzasListPage;
