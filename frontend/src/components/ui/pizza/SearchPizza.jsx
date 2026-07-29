import { useNavigate } from 'react-router-dom';

import Modal from '@/components/ui/Modal';
import AdminDeletePizza from '@/components/ui/pizza/AdminDeletePizza';

function SearchPizza({ filteredPizzas, search, sortOption, handleSortChange, handleSearch, isAdmin=false, isOpen, actionModal, handleClose, styleModalCotent, pizzaSelected, handleSubmitDelete, handleClick, isSubmitting }) {

    const navigate = useNavigate();

    const cellTableClass = isAdmin ? "pizzaSearchTableBodyCellAdmin" : "pizzaSearchTableBodyCell";

    const modalContent = {

        errorServer:(<p className="pModalServerError">Impossible de se connecter au serveur...</p>),
        
        deletePizza: (
            <AdminDeletePizza
                pizzaSelected={pizzaSelected}
                handleSubmitDelete={handleSubmitDelete}
                handleClose={handleClose}
                isSubmitting={isSubmitting}
            />
        ),
    };

    return (
        <>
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

                {isAdmin && 
                    <Modal isOpen={isOpen} onClose={handleClose} styleModalContent={styleModalCotent}>

                        {modalContent[actionModal] ?? null}
                        
                    </Modal>
                }

                <table className="pizzaSearchTable">

                    <thead className="pizzaSearchTableHeader">

                        <tr>
                            <th className="pizzaSearchTableHeaderCell">Image de la pizza</th>
                            <th className="pizzaSearchTableHeaderCell">Nom de la pizza</th>
                            <th className="pizzaSearchTableHeaderCell">Prix</th>
                            <th className="pizzaSearchTableHeaderCell">Gluten</th>
                            <th className="pizzaSearchTableHeaderCell">Description</th>
                            <th className="pizzaSearchTableHeaderCell">Ingrédients</th>
                            {isAdmin && <th className="pizzaSearchTableHeaderCell">Actions</th>}
                        </tr>

                    </thead>

                    <tbody className="pizzaSearchTableBody">

                        {filteredPizzas.map((pizza) => (
                            
                            <tr className="pizzaSearchTableBodyRow" key={pizza.id} onClick={() => { if(!isAdmin){ navigate(`/pizzas/${pizza.id}`) } } }>
                                
                                <td className={cellTableClass}>{pizza.imageURL && (
                                    <img
                                        className="pizzaDetailImagePublicHome"
                                        width="200px"
                                        src={pizza.imageURL} 
                                        alt={pizza.name}
                                    />
                                )}</td>
                                <td className={cellTableClass}>{pizza.name}</td>
                                <td className={cellTableClass}>{pizza.price.toFixed(2)}€</td>
                                <td className={cellTableClass}>{pizza.containsGluten ? "Oui" : "Non"}</td>
                                <td className={cellTableClass}>{pizza.description}</td>
                                <td className={cellTableClass}>{pizza.ingredients}</td>
                                {isAdmin && 
                                    <td className={cellTableClass}>

                                        <div className="buttonsTableContainer">

                                            <button className='pizzaButton pizzaButtonTable' onClick={() => navigate(`/dashboard/pizzas/${pizza.id}/edit`)}> 
                                                ✏️ Modifier la pizza 
                                            </button>

                                            <button className='pizzaButton pizzaButtonTable' onClick={() => handleClick(pizza, "deletePizza", "modalDeleteContent")}>
                                                ❌ Supprimer la pizza
                                            </button>

                                        </div>

                                    </td>
                                }
                                
                            </tr>
                        ))}

                    </tbody>
                    
                </table>

            </div>
        </>
    );
}

export default SearchPizza;
