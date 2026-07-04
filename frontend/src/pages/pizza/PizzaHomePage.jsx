import { Link } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

function PizzaHomePage() {

    return (
        <>
            <Header text="Accueil" style={"headerContainerButtons"}>

                <div className="buttonsHeader">

                    <Link title="Bouton de connexion" className="buttonsConInc" to="/connexion"> Connexion </Link>

                    <Link title="Bouton d'inscription" className="buttonsConInc" to="/inscription"> Inscription </Link>

                </div>

            </Header>

            <main>

                <h1>Bienvenue sur le site du Pizzaiolo !</h1>

                <Link title="Voir les pizzas !" className="myButtonHome" to="/pizzas">🍕 Voir les pizzas maintenant ! 🍕</Link>

            </main>
                
            <Footer />
        </>
    );
}

export default PizzaHomePage;
