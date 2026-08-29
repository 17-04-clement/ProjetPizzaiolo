function CustomPizzaAllUsers({ customPizzas, filteredUsers, formatDate }) {

    const customPizzasList = Array.isArray(customPizzas) ? customPizzas : [];

    const usersList = Array.isArray(filteredUsers) ? filteredUsers : [];

    return (
        <>
            {customPizzasList.length === 0 ? (

                <div className="nothing-favorite-container">

                    <p className="text-information">Il n'y a aucune pizza créée par les utilisateurs, sur le site, pour le moment. Attendez qu'un ou des Pizzaiolos en font !!!</p>

                </div>

            ) : (

                <div className="table-container">

                    <table className="table-collection">
                        
                        <thead className="table-header-collection">

                            <tr>
                                <th className="table-header-cell-collection">Nom</th>
                                <th className="table-header-cell-collection">Gluten</th>
                                <th className="table-header-cell-collection">Description</th>
                                <th className="table-header-cell-collection">Ingrédients</th>
                                <th className="table-header-cell-collection">Date de création</th>
                                <th className="table-header-cell-collection">Propriétaire</th>
                            </tr>
                            
                        </thead>

                        <tbody className="pizzaSearchTableBody">

                            {customPizzasList.map((customPizza) => {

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
