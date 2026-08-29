import { useNavigate } from 'react-router-dom';

function CustomPizzaUser({ customPizzas, onDeleteRequest, formatDate }) {

    const navigate = useNavigate();

    const customPizzasList = Array.isArray(customPizzas) ? customPizzas : [];

    return (
        <>
            {customPizzasList.length === 0 ? (

                <div className="nothing-favorite-container">

                    <p className="text-information">Vous n'avez aucune pizza créée par vous pour le moment. Créée-en une pour devenir le meilleur Pizzaiolo !!!</p>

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
                                <th className="table-header-cell-collection">Actions</th>
                            </tr>
                            
                        </thead>

                        <tbody className="pizzaSearchTableBody">

                            {customPizzasList.map((customPizza) => (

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
