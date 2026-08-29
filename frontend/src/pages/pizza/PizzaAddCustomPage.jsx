import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import ServiceAddCustomPizza from '@/features/pizza/ServiceAddCustomPizza';

function PizzaAddCustom() {

    return (
        <>
            <Header 
                text="Créer une nouvelle pizza customisée !"
                titleLink={"Retour à la gestion de ces pizzas customisées"}
                to={"/dashboard/pizzas/custom"}
            />

            <main>

                <ServiceAddCustomPizza />

            </main>

            <Footer/>  
        </>
    );
}

export default PizzaAddCustom;
