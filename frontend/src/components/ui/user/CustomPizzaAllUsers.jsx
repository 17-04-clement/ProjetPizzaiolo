function CustomPizzaAllUsers({ 
    customPizzas,
    filteredUsers,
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

    const usersList = Array.isArray(filteredUsers) ? filteredUsers : [];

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

                    <p className="text-information">Il n'y a aucune pizza créée par les utilisateurs, sur le site, pour le moment. Attendez qu'un ou des Pizzaiolos en font !!!</p>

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
                                <th className="table-header-cell-collection">Propriétaire</th>
                            </tr>
                            
                        </thead>

                        <tbody className="pizzaSearchTableBody">

                            {customListFiltered.map((customPizza) => {

                                const owner = usersList.find((user) => user.id === customPizza.userId);

                                return (
                                    <tr className="table-row-collection" key={customPizza.id}>

                                        <td className="table-body-cell-collection">{customPizza.name}</td>
                                        <td className="table-body-cell-collection">{customPizza.containsGluten ? "Oui" : "Non"}</td>
                                        <td className="table-body-cell-collection">{customPizza.description}</td>
                                        <td className="table-body-cell-collection">{customPizza.ingredients}</td>
                                        <td className="table-body-cell-collection">{formatDate(customPizza.createdAt)}</td>
                                        <td className="table-body-cell-collection">{owner?.userName ?? "Utilisateur inconnu"}</td>

                                    </tr>
                                );
                            })}

                        </tbody>

                    </table>

                </div>
            )}
        </>
    );

}

export default CustomPizzaAllUsers;
