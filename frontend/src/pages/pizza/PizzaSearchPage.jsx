import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';

import Footer from '@/components/layouts/Footer';
import Header from '@/components/layouts/Header';
import PizzaLoadingOrError from '@/components/ui/PizzaLoadingOrError';

import { usePizzaFilter } from '@/hooks/usePizzaFilter';
import { getPizzas } from '@/api/PizzaApi';

function PizzaSearchPage() {

    const navigate = useNavigate();

    const [pizzas, setPizzas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [searchParams, setSearchParams] = useSearchParams();

    useEffect(() => {
        async function loadPizzas() {
            try {
                const data = await getPizzas();
                setPizzas(data);
            }
            catch (err) {
                let message;

                switch (err.message) {
                    case "Failed to fetch":
                        message = "Impossible de se connecter au serveur.";
                        break;

                    case "SERVER_ERROR":
                        message = "Le serveur a rencontré un problème.";
                        break;

                    default:
                        message = "Une erreur inattendue est survenue.";
                }
                setError(message);
            }
            finally {
                setLoading(false);
            }
        }
        loadPizzas();
    }, []);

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

    if (loading) {
        return <PizzaLoadingOrError textHeader={"Chargement des pizzas"} textP={"Veuillez patientez pendant le chargement des pizzas..."}/>
    }

    if (error) {
        return <PizzaLoadingOrError textHeader={"Erreur du serveur"} textP={"Erreur : " + error}/>
    }

    return (
        <>
            <Header text="Recherche de pizzas" style={"headerContainer"}>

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
                                    <td className="pizzaSearchTableBodyCell">{pizza.containsGluten ? "Oui" : "Non"}</td>
                                    <td className="pizzaSearchTableBodyCell">{pizza.description}</td>
                                    <td className="pizzaSearchTableBodyCell">{pizza.ingredients}</td>
                                </tr>
                            ))}
                        </tbody>
                        
                    </table>

                </div>

            </main>

            <Footer />
        </>
    );
}

export default PizzaSearchPage;
