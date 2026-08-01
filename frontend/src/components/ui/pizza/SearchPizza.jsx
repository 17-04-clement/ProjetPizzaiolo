import { useNavigate } from 'react-router-dom';

import Modal from '@/components/ui/Modal';
import AdminDeletePizza from '@/components/ui/pizza/AdminDeletePizza';

function SearchPizza({ filteredPizzas, search, sortOption, glutenFilter, handleSortChange, handleSearch, handleGlutenFilterChange, handleResetFilters, isAdmin=false, isOpen, actionModal, handleClose, styleModalCotent, pizzaSelected, handleSubmitDelete, handleClick, isSubmitting }) {

    const navigate = useNavigate();

    const cellTableClass = isAdmin ? "pizzaSearchTableBodyCellAdmin" : "pizzaSearchTableBodyCell";

    const toggleSort = (ascOption, descOption) => {
        const value = sortOption === ascOption ? descOption : ascOption;
        handleSortChange({ target: { value } });
    };

    const getSortIcon = (ascOption, descOption) => {
        if (sortOption === ascOption) return "▲";
        if (sortOption === descOption) return "▼";
        return "▲/▼";
    };

    const getTitleTextSort = (ascOption, descOption) => {
        if (sortOption === ascOption) return "Trié par ordre croissant";
        if (sortOption === descOption) return "Trié par ordre décroissant";
        return "Trié par défaut";
    };

    const formatDate = (value) => {
        if (!value) return "";
        const date = new Date(value);
        return isNaN(date.getTime()) ? "" : date.toLocaleDateString('fr-FR');
    };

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

                <div className="pizzaSearchInputContainer">

                    <input className="pizzaSearchInput" value={search} name="pizzaSearch" type="text" placeholder="Rechercher une pizza..."  onChange={handleSearch} />

                </div>

                <div className="pizzaSearchGlutenContainer">

                    <label className="pizzaSearchGlutenLabel" htmlFor="glutenFilter">Filtrer par gluten :</label>
                    <select
                        id="glutenFilter"
                        className="pizzaSearchGlutenSelect"
                        value={glutenFilter}
                        onChange={(e) => handleGlutenFilterChange(e.target.value)}
                    >
                        <option value="All">Tous</option>
                        <option value="Yes">Avec gluten</option>
                        <option value="No">Sans gluten</option>
                    </select>
                    
                    <button type="button" className="pizzaButton pizzaButtonTable" onClick={handleResetFilters} style={{ marginLeft: '10px' }}>
                        Réinitialiser
                    </button>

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
                            <th className="pizzaSearchTableHeaderCell">
                                Nom <button title={getTitleTextSort("FilterName1", "FilterName2")} type="button" className="pizzaSortHeaderButton" onClick={() => toggleSort("FilterName1", "FilterName2")}> {getSortIcon("FilterName1", "FilterName2")}</button>
                            </th>
                            <th className="pizzaSearchTableHeaderCell">
                                Prix <button title={getTitleTextSort("FilterPrice1", "FilterPrice2")} type="button" className="pizzaSortHeaderButton" onClick={() => toggleSort("FilterPrice1", "FilterPrice2")}> {getSortIcon("FilterPrice1", "FilterPrice2")}</button>
                            </th>
                            <th className="pizzaSearchTableHeaderCell">Gluten</th>
                            <th className="pizzaSearchTableHeaderCell">Description</th>
                            <th className="pizzaSearchTableHeaderCell">Ingrédients</th>
                            <th className="pizzaSearchTableHeaderCell">
                                Date <button title={getTitleTextSort("FilterDate1", "FilterDate2")} type="button" className="pizzaSortHeaderButton" onClick={() => toggleSort("FilterDate1", "FilterDate2")}> {getSortIcon("FilterDate1", "FilterDate2")}</button>
                            </th>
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
                                <td className={cellTableClass}>{formatDate(pizza.createdAt)}</td>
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
