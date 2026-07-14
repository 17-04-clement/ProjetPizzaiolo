import { useParams } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';
import NotFoundPage from '@/pages/load-error/NotFoundPage';

import { useAuth } from '@/hooks/useAuth';

function PizzaDetailPage() {

    const { id } = useParams();

    const { pizzas, pizzasLoading } = useAuth();

    if (pizzasLoading) {
        return (
            <LoadingOrErrorPage
                textHeader="Chargement..."
                textP="Chargement de la pizza..."
            />
        );
    }

    const pizza = pizzas.find((p) => p.id === Number(id));

    if (!pizza) {
        return <NotFoundPage />;
    }

    return (
        <>
            <Header text="Détail de la pizza" titleLink={"Retour à la liste de pizzas"} to={"/pizzas"}/>
            
            <main className="pizzaDetailPage">

                <div className="pizzaDetailContainer">

                    <dl className="pizzaDetailList">

                        <dt className="pizzaDetailLabel">Nom de la pizza :</dt>
                        <dd className="pizzaDetailValue">{pizza.name}</dd>

                        <dt className="pizzaDetailLabel">Prix :</dt>
                        <dd className="pizzaDetailValue">{pizza.price.toFixed(2)} €</dd>

                        <dt className="pizzaDetailLabel">Gluten :</dt>
                        <dd className="pizzaDetailValue">{pizza.ContainsGluten ? "Oui" : "Non"}</dd>

                        <dt className="pizzaDetailLabel">Description :</dt>
                        <dd className="pizzaDetailValue">{pizza.description}</dd>

                        <dt className="pizzaDetailLabel">Ingrédients :</dt>
                        <dd className="pizzaDetailValue">{pizza.ingredients}</dd>

                        <dt className="pizzaDetailLabel">Image :</dt>
                        <dd className="pizzaDetailValue"><img className="pizzaDetailImage" src={pizza.imageURL} alt={pizza.name} /></dd>

                    </dl>

                </div>
            
            </main>

            <Footer />
        </>
    );
}

export default PizzaDetailPage;
