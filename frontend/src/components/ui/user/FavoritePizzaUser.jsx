function FavoritePizzaUser({ pizzasFavorite, onDeleteRequest }) {

    const favoriteList = Array.isArray(pizzasFavorite) ? pizzasFavorite : [];

    return (
        <>
            {favoriteList.length === 0 ? (

                <div className="pizzaSearchNoFavorite">
                    <p className="PLoadingOrError">Vous n'avez aucune pizza favorite pour le moment. Cherchez-en une ! et ajoutez-la à vos favoris.</p>
                </div>

            ) : (

                <div className="pizzaSearchTableContainer">

                    <table className="pizzaSearchTable">
                        
                        <thead className="pizzaSearchTableHeader">

                            <tr>
                                <th className="pizzaSearchTableHeaderCell">Image</th>
                                <th className="pizzaSearchTableHeaderCell">Nom</th>
                                <th className="pizzaSearchTableHeaderCell">Prix</th>
                                <th className="pizzaSearchTableHeaderCell">Gluten</th>
                                <th className="pizzaSearchTableHeaderCell">Description</th>
                                <th className="pizzaSearchTableHeaderCell">Ingrédients</th>
                                <th className="pizzaSearchTableHeaderCell">Actions</th>
                            </tr>
                            
                        </thead>

                        <tbody className="pizzaSearchTableBody">

                            {favoriteList.map((pizza) => (

                                <tr className="pizzaSearchTableBodyRow" key={pizza.id}>
                                    <td className="pizzaSearchTableBodyCellAdmin">
                                        <img 
                                            className="pizzaDetailImagePublicHome"
                                            width="200px" 
                                            src={pizza.imageURL} 
                                            alt={pizza.name} />
                                    </td>
                                    <td className="pizzaSearchTableBodyCellAdmin">{pizza.name}</td>
                                    <td className="pizzaSearchTableBodyCellAdmin">{pizza.price.toFixed(2)}€</td>
                                    <td className="pizzaSearchTableBodyCellAdmin">{pizza.containsGluten ? "Oui" : "Non"}</td>
                                    <td className="pizzaSearchTableBodyCellAdmin">{pizza.description}</td>
                                    <td className="pizzaSearchTableBodyCellAdmin">{pizza.ingredients}</td>
                                    <td className="pizzaSearchTableBodyCellAdmin">
                                        <button className='pizzaButton pizzaButtonTable' onClick={() => onDeleteRequest(pizza)}>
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
