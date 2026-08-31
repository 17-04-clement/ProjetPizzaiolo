function FavoritePizzaUser({
    pizzasFavorite,
    filteredFavoritePizzas, 
    onDeleteRequest, 
    searchFavorite, 
    glutenFilterFavorite, 
    handleSearch, 
    handleGlutenFilterChange,
    handleResetFilters,
    toggleSort,
    getSortIcon,
    getTitleTextSort }) {

    const favoriteList = Array.isArray(pizzasFavorite) ? pizzasFavorite : []
    const favoriteListFiltered = Array.isArray(filteredFavoritePizzas) ? filteredFavoritePizzas : [];

    return (
        <>
            {favoriteList.length !== 0 && (

                <div className="search-filter-container">

                    <div className="search-container">

                        <input className="search-input" value={searchFavorite} name="pizzaSearch" type="text" placeholder="Rechercher une pizza..." onChange={handleSearch} />

                    </div>

                    <div className="filter-container">

                        <label className="filter-label" htmlFor="glutenFilter">Filtrer par gluten :</label>
                        <select
                            id="glutenFilter"
                            className="filter-select-options"
                            value={glutenFilterFavorite}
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

            {favoriteList.length === 0 ? (

                <div className="nothing-favorite-container">

                    <p className="text-information">Il n'y a aucune pizza favorite. Cherchez-en une ! et ajoutez-la à vos favoris.</p>

                </div>

            ) : (

                <div className="table-container">

                    <table className="table-collection">
                        
                        <thead className="table-header-collection">

                            <tr>
                                <th className="table-header-cell-collection">Image</th>
                                <th className="table-header-cell-collection">
                                    Nom <button title={getTitleTextSort("FilterName1", "FilterName2")} type="button" className="table-sort-button" onClick={() => toggleSort("FilterName1", "FilterName2")}> {getSortIcon("FilterName1", "FilterName2")}</button>
                                </th>
                                <th className="table-header-cell-collection">
                                    Prix <button title={getTitleTextSort("FilterPrice1", "FilterPrice2")} type="button" className="table-sort-button" onClick={() => toggleSort("FilterPrice1", "FilterPrice2")}> {getSortIcon("FilterPrice1", "FilterPrice2")}</button>
                                </th>
                                <th className="table-header-cell-collection">Gluten</th>
                                <th className="table-header-cell-collection">Description</th>
                                <th className="table-header-cell-collection">Ingrédients</th>
                                <th className="table-header-cell-collection">Actions</th>
                            </tr>
                            
                        </thead>

                        <tbody className="pizzaSearchTableBody">

                            {favoriteListFiltered.map((pizza) => (

                                <tr className="table-row-collection" key={pizza.id}>

                                    <td className="table-body-cell-collection">
                                        <img 
                                            className="table-image-collection"
                                            src={pizza.imageURL} 
                                            alt={pizza.name}
                                        />
                                    </td>
                                    <td className="table-body-cell-collection">{pizza.name}</td>
                                    <td className="table-body-cell-collection">{pizza.price.toFixed(2)}€</td>
                                    <td className="table-body-cell-collection">{pizza.containsGluten ? "Oui" : "Non"}</td>
                                    <td className="table-body-cell-collection">{pizza.description}</td>
                                    <td className="table-body-cell-collection">{pizza.ingredients}</td>
                                    <td className="table-body-cell-collection">
                                        <button className="default-button table-default-button" onClick={() => onDeleteRequest(pizza)}>
                                            ❌ Supprimer la pizza de mes favoris
                                        </button>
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

export default FavoritePizzaUser;
