import { useNavigate } from 'react-router-dom';

import Modal from '@/components/ui/Modal';
import AdminDeletePizza from '@/components/ui/pizza/AdminDeletePizza';
import PizzaFavoriteModal from '@/components/ui/pizza/PizzaFavoriteModal';

function SearchPizza({
    filteredPizzas,
    search,
    glutenFilter,
    handleSearch,
    handleGlutenFilterChange,
    handleResetFilters,
    isAdmin = false,
    isUserConnected = false,
    isOpen,
    actionModal,
    handleClose,
    styleModalCotent,
    pizzaSelected,
    handleSubmitDelete,
    handleClick,
    isSubmitting,
    handleAddFavorite,
    favoriteStatus,
    toggleSort,
    getSortIcon,
    getTitleTextSort,
    formatDate }) {

    const navigate = useNavigate();

    const cellTableClass = (isAdmin || isUserConnected) ? "table-body-cell-collection" : "table-body-cell-collection--public";

    const modalContent = {

        errorServer:(<p className="modal-server-error">Impossible de se connecter au serveur...</p>),
        
        deletePizza: (
            <AdminDeletePizza
                pizzaSelected={pizzaSelected}
                handleSubmitDelete={handleSubmitDelete}
                handleClose={handleClose}
                isSubmitting={isSubmitting}
            />
        ),

        addFavoritePizza: (
            <PizzaFavoriteModal
                pizzaSelected={pizzaSelected}
                handleAddFavorite={handleAddFavorite}
                handleClose={handleClose}
                isSubmitting={isSubmitting}
                status={favoriteStatus}
            />
        )
    };

    return (
        <>
            <div className="search-filter-container">

                <div className="search-container">

                    <input className="search-input" value={search} name="pizzaSearch" type="text" placeholder="Rechercher une pizza..." onChange={handleSearch} />

                </div>

                <div className="filter-container">

                    <label className="filter-label" htmlFor="glutenFilter">Filtrer par gluten :</label>
                    <select
                        id="glutenFilter"
                        className="filter-select-options"
                        value={glutenFilter}
                        onChange={(e) => handleGlutenFilterChange(e.target.value)}
                    >
                        <option value="All">Tous</option>
                        <option value="Yes">Avec gluten</option>
                        <option value="No">Sans gluten</option>
                    </select>
                    
                    <button type="button" className="default-button table-default-button" onClick={handleResetFilters} style={{ width: 'auto', marginLeft: '10px' }}>
                        Réinitialiser
                    </button>

                </div>

            </div>

            <div className="table-container">

                {(isAdmin || isUserConnected) && 
                    <Modal isOpen={isOpen} onClose={handleClose} styleModalContent={styleModalCotent}>

                        {modalContent[actionModal] ?? null}
                        
                    </Modal>
                }

                <table className="table-collection">

                    <thead className="table-header-collection">

                        <tr>
                            <th className="table-header-cell-collection">Image de la pizza</th>
                            <th className="table-header-cell-collection">
                                Nom <button title={getTitleTextSort("FilterName1", "FilterName2")} type="button" className="table-sort-button" onClick={() => toggleSort("FilterName1", "FilterName2")}> {getSortIcon("FilterName1", "FilterName2")}</button>
                            </th>
                            <th className="table-header-cell-collection">
                                Prix <button title={getTitleTextSort("FilterPrice1", "FilterPrice2")} type="button" className="table-sort-button" onClick={() => toggleSort("FilterPrice1", "FilterPrice2")}> {getSortIcon("FilterPrice1", "FilterPrice2")}</button>
                            </th>
                            <th className="table-header-cell-collection">Gluten</th>
                            <th className="table-header-cell-collection">Description</th>
                            <th className="table-header-cell-collection">Ingrédients</th>
                            <th className="table-header-cell-collection">
                                Date <button title={getTitleTextSort("FilterDate1", "FilterDate2")} type="button" className="table-sort-button" onClick={() => toggleSort("FilterDate1", "FilterDate2")}> {getSortIcon("FilterDate1", "FilterDate2")}</button>
                            </th>
                            {isAdmin && <th className="table-header-cell-collection">Actions</th>}
                            {isUserConnected && !isAdmin && <th className="table-header-cell-collection">Mettre en favori</th>}
                        </tr>

                    </thead>

                    <tbody className="pizzaSearchTableBody">

                        {filteredPizzas.map((pizza) => (
                            
                            <tr className="table-row-collection" key={pizza.id} 
                                onClick={() => { 
                                    if(!isAdmin && !isUserConnected) { 
                                        navigate(`/pizzas/${pizza.id}`) 
                                    }
                                }}
                            >
                            
                                <td className={cellTableClass}>{pizza.imageURL && (
                                    <img
                                        className="table-image-collection"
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

                                        <div className="table-buttons-container">

                                            <button className="default-button table-default-button" onClick={() => navigate(`/dashboard/pizzas/${pizza.id}/edit`)}> 
                                                ✏️ Modifier la pizza 
                                            </button>

                                            <button className="default-button table-default-button" onClick={() => handleClick(pizza, "deletePizza", "modal-content--delete")}>
                                                ❌ Supprimer la pizza
                                            </button>

                                        </div>

                                    </td>
                                }
                                {isUserConnected && !isAdmin &&
                                    <td className={cellTableClass}>

                                        <button className="default-button table-default-button" onClick={() => handleClick(pizza, "addFavoritePizza", "modal-content--favorite")}>
                                            ⭐ Ajouter aux favoris
                                        </button>
                                        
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
