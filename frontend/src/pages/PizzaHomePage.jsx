import { Link } from 'react-router-dom'

import Header from '../components/Header'
import Footer from '../components/Footer'

function PizzaHomePage() {

    return (
        <>
            <Header text="Accueil" />

                <main>

                    <h1>Bienvenue sur le site du Pizzaiolo !</h1>

                    <Link title="Voir les pizzas !" className="myButtonHome" to="/pizzas">🍕 Voir les pizzas maintenant ! 🍕</Link>

                </main>
                
            <Footer />
        </>
    )
}

export default PizzaHomePage