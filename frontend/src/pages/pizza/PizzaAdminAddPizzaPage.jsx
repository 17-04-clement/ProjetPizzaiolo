import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import ServiceAdminAddPizza from '@/features/pizza/ServiceAdminAddPizza';

function PizzaAdminAddPizzaPage() {

    return (
        <>
            <Header 
                text="Ajouter une nouvelle pizza !"
                titleLink={"Retour à la liste des pizzas"}
                to={"/dashboard/pizzas/manage"}
            />

            <main>

                <ServiceAdminAddPizza />

            </main>

            <Footer/>  
        </>
    );
};

export default PizzaAdminAddPizzaPage;
