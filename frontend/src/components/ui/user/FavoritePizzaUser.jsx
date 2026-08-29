function FavoritePizzaUser({ pizzasFavorite, onDeleteRequest }) {

    const favoriteList = Array.isArray(pizzasFavorite) ? pizzasFavorite : [];

    return (
        <>
            {favoriteList.length === 0 ? (

                <div className="nothing-favorite-container">

                    <p className="text-information">Vous n'avez aucune pizza favorite pour le moment. Cherchez-en une ! et ajoutez-la à vos favoris.</p>

                </div>

            ) : (

                <div className="table-container">

                    <table className="table-collection">
                        
                        <thead className="table-header-collection">

                            <tr>
                                <th className="table-header-cell-collection">Image</th>
                                <th className="table-header-cell-collection">Nom</th>
                                <th className="table-header-cell-collection">Prix</th>
                                <th className="table-header-cell-collection">Gluten</th>
                                <th className="table-header-cell-collection">Description</th>
                                <th className="table-header-cell-collection">Ingrédients</th>
                                <th className="table-header-cell-collection">Actions</th>
                            </tr>
                            
                        </thead>

                        <tbody className="pizzaSearchTableBody">

                            {favoriteList.map((pizza) => (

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
