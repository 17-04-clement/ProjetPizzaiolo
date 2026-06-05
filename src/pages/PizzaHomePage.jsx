import { Link } from 'react-router-dom'

import Header from '../components/Header'
import Footer from '../components/Footer'

function PizzaHomePage() {

    return (
        <>
            <Header text="Page d'accueil" />

                <main>

                    <h1>Bienvenue sur le site du projet Pizzaiolo !</h1>

                    <Link className="myButtonHome" to="/">🍕 ^^ ! Voir les pizzas maintenant ! ^^ 🍕</Link>

                </main>
                
            <Footer />
        </>
    )
}

export default PizzaHomePage