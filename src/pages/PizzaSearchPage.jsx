import { Link, useNavigate, useSearchParams } from "react-router-dom"

import Footer from "../components/Footer"
import Header from "../components/Header"

import { usePizzaFilter } from "../hooks/usePizzaFilter";

function PizzaSearchPage() {
    const navigate = useNavigate()

    // Test Data pizzas, avant d'avoir la connexion à une API ou une base de données
    const pizzas = [
        {
            id: 1,
            name: "Margherita",
            price: 12.50,
            gluten: false,
            description: "Une pizza simple et classique préparée avec une base de sauce tomate, de la mozzarella fondante et quelques feuilles de basilic frais, le tout sur une pâte traditionnelle légèrement croustillante",
            ingredients: ["Sauce tomate", "Mozzarella", "Basilic"],
            image_url: "http://localhost:5173/imagesPizzas/PizzaMargherita.jpg"
        },
        {
            id: 2,
            name: "Pepperoni",
            price: 14,
            gluten: true,
            description: "Une pizza savoureuse à base de sauce tomate, mozzarella fondante et pepperoni légèrement épicé, offrant un goût relevé et gourmand.",
            ingredients: ["Sauce tomate", "Mozzarella", "Pepperoni"],
            image_url: "http://localhost:5173/imagesPizzas/PizzaPepperoni.jpg"
        },
        {
            id: 3,
            name: "Végétarienne",
            price: 15.50,
            gluten: false,
            description: "Une pizza colorée et équilibrée garnie de sauce tomate, mozzarella et un mélange de légumes grillés tels que poivrons, courgettes et aubergines.",
            ingredients: ["Sauce tomate", "Mozzarella", "Légumes grillés"],
            image_url: "http://localhost:5173/imagesPizzas/PizzaVégétarienne.jpg"
        },
        {
            id: 4,
            name: "Quatre Fromages",
            price: 13,
            gluten: true,
            description: "Une pizza riche et fondante composée d'un mélange de mozzarella, gorgonzola, parmesan et fromage de chèvre, sur une base crème onctueuse.",
            ingredients: ["Sauce tomate", "Mozzarella", "Gorgonzola", "Parmesan", "Ricotta"],
            image_url: "http://localhost:5173/imagesPizzas/PizzaQuatreFromages.jpg"
        }
    ]

    const [searchParams, setSearchParams] = useSearchParams();

    const {
        filteredPizzas,
        search,
        sortOption,
        setSearch,
        setSortOption
    } = usePizzaFilter(pizzas, searchParams.get("search") || "", searchParams.get("sort") || "FilterName1");

    const handleSearch = (e) => {
        const value = e.target.value;

        setSearch(value);
        updateURL(value, sortOption);
    };

    const handleSortChange = (e) => {
        const value = e.target.value;

        setSortOption(value);
        updateURL(search, value);
    };

    const updateURL = (newSearch, newSort) => {
        const params = {};

        if (newSearch) params.search = newSearch;
        if (newSort && newSort !== "FilterName1") params.sort = newSort;

        setSearchParams(params);
    };

    return (
        <>
            <Header text="Recherche de pizzas" >

                <Link title="Retour à l'accueil" className="backToHome" to="/"><span className="arrow"></span></Link>

            </Header>
            
            <main className="pizzaSearchPage">

                <div className="pizzaSearchContainer">

                    <div className="pizzaSearchFilterContainer">

                        <select className="selectionSearchFilter" name="filterSearch" value={sortOption} onChange={handleSortChange}>

                            <option value="FilterName1">Nom de la pizza (tri par défaut)</option>
                            <option value="FilterName2">Nom alphabétique croissant</option>
                            <option value="FilterName3">Nom alphabétique décroissant</option>
                            <option value="FilterPrice1">Prix croissant</option>
                            <option value="FilterPrice2">Prix décroissant</option>
                            <option value="FilterGluten1">Pizza contenant du gluten</option>
                            <option value="FilterGluten2">Pizza ne contenant pas du gluten</option>

                        </select>

                    </div>

                    <div className="pizzaSearchInputContainer">

                        <input className="pizzaSearchInput" value={search} name="pizzaSearch" type="text" placeholder="Rechercher une pizza..."  onChange={handleSearch} />

                    </div>

                </div>

                <div className="pizzaSearchTableContainer">

                    <table className="pizzaSearchTable">

                        <thead className="pizzaSearchTableHeader">
                            <tr>
                                <th className="pizzaSearchTableHeaderCell">Nom de la pizza</th>
                                <th className="pizzaSearchTableHeaderCell">Prix</th>
                                <th className="pizzaSearchTableHeaderCell">Gluten</th>
                                <th className="pizzaSearchTableHeaderCell">Description</th>
                                <th className="pizzaSearchTableHeaderCell">Ingrédients</th>
                            </tr>
                        </thead>

                        <tbody className="pizzaSearchTableBody">
                            {filteredPizzas.map((pizza) => (
                                <tr className="pizzaSearchTableBodyRow" key={pizza.id} onClick={() => navigate(`/pizzas/${pizza.id}`, { state: { pizza } })} style={{ cursor: 'pointer' }}>
                                    <td className="pizzaSearchTableBodyCell">{pizza.name}</td>
                                    <td className="pizzaSearchTableBodyCell">{pizza.price.toFixed(2)}€</td>
                                    <td className="pizzaSearchTableBodyCell">{pizza.gluten ? "Oui" : "Non"}</td>
                                    <td className="pizzaSearchTableBodyCell">{pizza.description}</td>
                                    <td className="pizzaSearchTableBodyCell">{pizza.ingredients.join(", ")}</td>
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