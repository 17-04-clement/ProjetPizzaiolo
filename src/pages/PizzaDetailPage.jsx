import { useLocation } from "react-router-dom"
import { Link } from "react-router-dom"

import Footer from "../components/Footer"
import Header from "../components/Header"

function PizzaDetailPage() {

    const pizza = useLocation().state.pizza

    return (
        <>
            <Header text="Détail de la pizza">

                <Link className="backToHome" to="/pizzas"><span className="arrow"></span></Link>

            </Header>
            
            <main>

                <h2> Détails de la pizza : </h2>
                <p>Nom : {pizza.name}</p>
                <p>Prix : {pizza.price.toFixed(2)} €</p>
                <p>Gluten : {pizza.gluten ? "Oui" : "Non"}</p>
                <p>Description : {pizza.description}</p>
                <p>Ingrédients : {pizza.ingredients.join(", ")}</p>

            </main>

            <Footer />
        </>
    )
}

export default PizzaDetailPage