import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import Modal from '@/components/ui/Modal';
import AdminDeletePizza from '@/components/ui/AdminDeletePizza';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';

import { useAuth } from '@/hooks/useAuth';
import { deletePizza } from '@/api/PizzaApi';

function PizzaAdminManagePage(){

    const navigate = useNavigate();

    const [isOpen, setIsOpen] = useState(false);
    const [styleModalCotent, setStyleModalContent] = useState("");
    const [pizzaSelected, setPizzaSelected] = useState(null);

    const {
        token,
        pizzasError, 
        pizzasLoading, 
        updateURL,
        setSortOption,
        setSearch,
        sortOption,
        search,
        filteredPizzas,
        loadPizzas,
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

    const handleClick = (pizza, style) => {
        setIsOpen(true);
        setPizzaSelected(pizza);
        setStyleModalContent(style);

    };

    const handleClose = () => {
        setIsOpen(false);
    };

    const handleSubmitDelete= async (event) => {
        event.preventDefault();

        try {
            await deletePizza(pizzaSelected.id, token);

            await loadPizzas();

            handleClose();

        } catch (e) {
            console.error(e);
        }
    };

    if (pizzasLoading) {
        return <LoadingOrErrorPage textHeader={"Chargement des pizzas"} textP={"Veuillez patientez pendant le chargement des pizzas..."}/>
    }

    if (pizzasError) {
        return <LoadingOrErrorPage textHeader={"Erreur du serveur"} textP={"Erreur : " + pizzasError}/>
    }

    return(
        <>
            <Header text="Gestion des pizzas" titleLink={"Retour au tableau de bord"} to={"/dashboard"}>

                <div className="pizzaButtonAddContainer">

                    <Link title={"Ajouter une nouvelle pizza"} className="pizzaButton pizzaButtonAdd" to={"/dashboard/pizzas/new"}> Ajouter une nouvelle pizza </Link>

                </div>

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

                <div className="pizzaSearchTableContainer pizzaSearchTableContainerAdmin">

                    <Modal isOpen={isOpen} onClose={handleClose} styleModalContent={styleModalCotent}>

                        <AdminDeletePizza
                            pizzaSelected={pizzaSelected}
                            handleSubmitDelete={handleSubmitDelete}
                            handleClose={handleClose}
                        />
                        
                    </Modal>

                    <table className="pizzaSearchTable">

                        <thead className="pizzaSearchTableHeader">
                            <tr>
                                <th className="pizzaSearchTableHeaderCell">Image de la pizza</th>
                                <th className="pizzaSearchTableHeaderCell">Nom de la pizza</th>
                                <th className="pizzaSearchTableHeaderCell">Prix</th>
                                <th className="pizzaSearchTableHeaderCell">Gluten</th>
                                <th className="pizzaSearchTableHeaderCell">Description</th>
                                <th className="pizzaSearchTableHeaderCell">Ingrédients</th>
                                <th className="pizzaSearchTableHeaderCell"> Actions </th>
                            </tr>
                        </thead>

                        <tbody className="pizzaSearchTableBody">
                            
                            {filteredPizzas.map((pizza) => (

                                <tr className="pizzaSearchTableBodyRow" key={pizza.id}>
                                    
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
                                    <td className="pizzaSearchTableBodyCell">

                                        <div className="buttonsTableContainer">

                                            <button className='pizzaButton pizzaButtonTable' onClick={() => navigate(`/dashboard/pizzas/${pizza.id}/edit`, { state: { pizza } })}> 
                                                ✏️ Modifier la pizza 
                                            </button>

                                            <button className='pizzaButton pizzaButtonTable' onClick={() => handleClick(pizza, "modalDeleteContent")}>
                                                ❌ Supprimer la pizza
                                            </button>

                                        </div>

                                    </td>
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

export default PizzaAdminManagePage;
