import { useNavigate } from 'react-router-dom';

import Footer from '@/components/layouts/Footer';
import Header from '@/components/layouts/Header';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';

import { useAuth } from '@/hooks/useAuth';

function PizzaSearchPage() {

    const navigate = useNavigate();

    const { 
        pizzasError, 
        pizzasLoading, 
        updateURL,
        setSortOption,
        setSearch,
        sortOption,
        search,
        filteredPizzas, 
    } = useAuth();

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

    if (pizzasLoading) {
        return <LoadingOrErrorPage textHeader={"Chargement des pizzas"} textP={"Veuillez patientez pendant le chargement des pizzas..."}/>
    }

    if (pizzasError) {
        return <LoadingOrErrorPage textHeader={"Erreur du serveur"} textP={"Erreur : " + pizzasError}/>
    }

    return (
        <>
            <Header text="Recherche de pizzas" titleLink={"Retour à l'accueil"} to={"/"}/>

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
                                <th className="pizzaSearchTableHeaderCell">Image de la pizza</th>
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
                                    <td className="pizzaSearchTableBodyCell">{pizza.imageURL && (
                                        <img 
                                            className="pizzaDetailImagePublicHome"
                                            width="200px"
                                            src={pizza.imageURL} 
                                            alt={pizza.name}
                                        />
                                    )}</td>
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
