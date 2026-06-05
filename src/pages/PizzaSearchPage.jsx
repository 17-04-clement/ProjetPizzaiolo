import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

import Footer from "../components/Footer"
import Header from "../components/Header"

function PizzaSearchPage() {
    const navigate = useNavigate()

    // Test Data pizzas, avant d'avoir la connexion à une API ou une base de données
    const pizzas = [
        {
            id: 1,
            name: "Margherita",
            price: 12.99,
            gluten: false,
            description: "Pizza classique avec sauce tomate et mozzarella",
            ingredients: ["Sauce tomate", "Mozzarella", "Basilic"]
        },
        {
            id: 2,
            name: "Pepperoni",
            price: 14.99,
            gluten: true,
            description: "Pizza épicée avec pepperoni et fromage",
            ingredients: ["Sauce tomate", "Mozzarella", "Pepperoni"]
        },
        {
            id: 3,
            name: "Végétarienne",
            price: 13.99,
            gluten: false,
            description: "Pizza saine avec légumes grillés et fromage",
            ingredients: ["Sauce tomate", "Mozzarella", "Légumes grillés"]
        },
        {
            id: 4,
            name: "Quatre Fromages",
            price: 15.99,
            gluten: true,
            description: "Pizza gourmande avec quatre types de fromage",
            ingredients: ["Sauce tomate", "Mozzarella", "Gorgonzola", "Parmesan", "Ricotta"]
        }
    ]

    const [tabPizzas, setTabPizzas] = useState(pizzas);

    const handleSearch = (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filteredPizzas = pizzas.filter(pizza => pizza.name.toLowerCase().includes(searchTerm));
        setTabPizzas(filteredPizzas);
    }

    return (
        <>
            <Header text="Recherche de pizzas" >

                <Link className="backToHome" to="/"><span className="arrow"></span></Link>

            </Header>
            
            <main className="pizzaSearchPage">

                <div className="pizzaSearchInputContainer">

                    <input className="pizzaSearchInput" name="pizzaSearch" type="text" placeholder="Rechercher une pizza..." onChange={handleSearch} />

                </div>


                <div className="pizzaSearchTableContainer">

                    <table className="pizzaSearchTable">

                        <thead className="pizzaSearchTableHeader">
                            <tr>
                                <th>Nom de la pizza</th>
                                <th>Prix</th>
                                <th>Gluten</th>
                                <th>Description</th>
                                <th>Ingrédients</th>
                            </tr>
                        </thead>

                        <tbody className="pizzaSearchTableBody">
                            {tabPizzas.map((pizza) => (
                                <tr key={pizza.id} onClick={() => navigate(`/pizzas/${pizza.id}`, { state: { pizza } })} style={{ cursor: 'pointer' }}>
                                    <td>{pizza.name}</td>
                                    <td>{pizza.price.toFixed(2)} €</td>
                                    <td>{pizza.gluten ? "Oui" : "Non"}</td>
                                    <td>{pizza.description}</td>
                                    <td>{pizza.ingredients.join(", ")}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                </div>

            </main>

            <Footer />

        </>
    )
}

export default PizzaSearchPage