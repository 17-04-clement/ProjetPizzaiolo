import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

function PizzaDetailPage() {

    const pizza = useLocation().state.pizza;

    return (
        <>
            <Header text="Détail de la pizza" style={"headerContainer"}>

                <Link title="Retour à la liste de pizzas" className="backToHome" to="/pizzas"><span className="arrow"></span></Link>

            </Header>
            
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
