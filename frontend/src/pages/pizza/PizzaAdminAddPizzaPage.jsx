import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import ServiceAdminAddForm from "@/features/pizza/ServiceAdminAddForm";

function PizzaAdminAddPizzaPage(){

    return(
        <>
            <Header text="Ajouter une nouvelle pizza !" titleLink={"Retour à la liste des pizzas"} to={"/dashboard/pizzas"}/>

            <main>

                <ServiceAdminAddForm />

            </main>

            <Footer/>  
        </>
    );
};

export default PizzaAdminAddPizzaPage;
