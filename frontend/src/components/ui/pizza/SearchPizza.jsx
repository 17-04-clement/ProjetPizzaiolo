import { useNavigate } from 'react-router-dom';

import Modal from '@/components/ui/Modal';
import AdminDeletePizza from '@/components/ui/pizza/AdminDeletePizza';

function SearchPizza({ filteredPizzas, search, sortOption, handleSortChange, handleSearch, isAdmin=false, isOpen, handleClose, styleModalCotent, pizzaSelected, handleSubmitDelete, handleClick }){

    const navigate = useNavigate();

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
                
                        <AdminDeletePizza
                            pizzaSelected={pizzaSelected}
                            handleSubmitDelete={handleSubmitDelete}
                            handleClose={handleClose}
                        />
                        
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
                            {isAdmin && <th className="pizzaSearchTableHeaderCell"> Actions </th>}
                        </tr>

                    </thead>

                    <tbody className="pizzaSearchTableBody">

                        {filteredPizzas.map((pizza) => (
                            
                            <tr className="pizzaSearchTableBodyRow" key={pizza.id} onClick={() => { if(!isAdmin){ navigate(`/pizzas/${pizza.id}`) } } }>
                                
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
                                {isAdmin && 
                                    <td className="pizzaSearchTableBodyCell">

                                        <div className="buttonsTableContainer">

                                            <button className='pizzaButton pizzaButtonTable' onClick={() => navigate(`/dashboard/pizzas/${pizza.id}/edit`)}> 
                                                ✏️ Modifier la pizza 
                                            </button>

                                            <button className='pizzaButton pizzaButtonTable' onClick={() => handleClick(pizza, "modalDeleteContent")}>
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
