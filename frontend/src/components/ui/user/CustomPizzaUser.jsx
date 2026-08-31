import { useNavigate } from 'react-router-dom';

function CustomPizzaUser({
    customPizzas,
    onDeleteRequest,
    filteredCustomPizzas,
    searchCustom,
    glutenFilterCustom,
    handleSearch,
    handleGlutenFilterChange,
    handleResetFilters,
    toggleSort,
    getSortIcon,
    getTitleTextSort,
    formatDate }) {

    const navigate = useNavigate();

    const customPizzasList = Array.isArray(customPizzas) ? customPizzas : [];
    const customListFiltered = Array.isArray(filteredCustomPizzas) ? filteredCustomPizzas : [];

    return (
        <>
            {customPizzasList.length !== 0 && (

                <div className="search-filter-container">

                    <div className="search-container">

                        <input className="search-input" value={searchCustom} name="pizzaSearch" type="text" placeholder="Rechercher une pizza..." onChange={handleSearch} />

                    </div>

                    <div className="filter-container">

                        <label className="filter-label" htmlFor="glutenFilter">Filtrer par gluten :</label>
                        <select
                            id="glutenFilter"
                            className="filter-select-options"
                            value={glutenFilterCustom}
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
            )}

            {customPizzasList.length === 0 ? (

                <div className="nothing-favorite-container">

                    <p className="text-information">Vous n'avez aucune pizza créée par vous pour le moment. Créée-en une pour devenir le meilleur Pizzaiolo !!!</p>

                </div>

            ) : (

                <div className="table-container">

                    <table className="table-collection">
                        
                        <thead className="table-header-collection">

                            <tr>
                                <th className="table-header-cell-collection">
                                    Nom <button title={getTitleTextSort("FilterName1", "FilterName2")} type="button" className="table-sort-button" onClick={() => toggleSort("FilterName1", "FilterName2")}> {getSortIcon("FilterName1", "FilterName2")}</button>
                                </th>
                                <th className="table-header-cell-collection">Gluten</th>
                                <th className="table-header-cell-collection">Description</th>
                                <th className="table-header-cell-collection">Ingrédients</th>
                                <th className="table-header-cell-collection">
                                    Date de création <button title={getTitleTextSort("FilterDate1", "FilterDate2")} type="button" className="table-sort-button" onClick={() => toggleSort("FilterDate1", "FilterDate2")}> {getSortIcon("FilterDate1", "FilterDate2")}</button>
                                </th>
                                <th className="table-header-cell-collection">Actions</th>
                            </tr>
                            
                        </thead>

                        <tbody className="pizzaSearchTableBody">

                            {customListFiltered.map((customPizza) => (

                                <tr className="table-row-collection" key={customPizza.id}>

                                    <td className="table-body-cell-collection">{customPizza.name}</td>
                                    <td className="table-body-cell-collection">{customPizza.containsGluten ? "Oui" : "Non"}</td>
                                    <td className="table-body-cell-collection">{customPizza.description}</td>
                                    <td className="table-body-cell-collection">{customPizza.ingredients}</td>
                                    <td className="table-body-cell-collection">{formatDate(customPizza.createdAt)}</td>
                                    <td className="table-body-cell-collection">
                                        
                                        <div className="table-buttons-container">

                                            <button className="default-button table-default-button" onClick={() => navigate(`/dashboard/pizzas/custom/${customPizza.id}/edit`)}> 
                                                ✏️ Modifier la pizza
                                            </button>

                                            <button className="default-button table-default-button" onClick={() => onDeleteRequest(customPizza)}>
                                                ❌ Supprimer la pizza créée
                                            </button>

                                        </div>
                                    </td>
                                    
                                </tr>
                            ))}

                        </tbody>

                    </table>

                </div>
            )}
        </>
    );

}

export default CustomPizzaUser;
