import { Link } from 'react-router-dom';

function MainUserHome({ pizzaDuJour, pizzasFavorite, pizzasFavoriteLoading, pizzasFavoriteError, customPizzas, customPizzasLoading, customPizzasError }) {

    return (
        <>
            <div className="dashboard--user">
                    
                <div className="dashboard-element">

                    <p className="details-label">La Pizza du jour :</p>

                    <div className="dashboard-list-container">

                        <ul className="dashboard-list list--today-pizza">

                            <li className="list-item--today-pizza">

                                <p className="details-label">La {pizzaDuJour.name}</p>

                            </li>

                            <li className="list-item--today-pizza">
                                
                                <p>{pizzaDuJour.description}</p>
                                
                            </li>

                            <li className="list-item--today-pizza">
                                
                                <img className="detail-image" src={pizzaDuJour.imageURL} alt={pizzaDuJour.name} /> 
                            
                            </li>

                        </ul>
            
                    </div>

                </div>

                <div className="dashboard-element">

                    <p className="details-label">Vos pizzas créée :</p>

                    <div className="dashboard-list-container">

                        {customPizzasLoading ? (
                            <p className="text-information">Chargement de vos pizzas créées...</p>

                        ) : customPizzasError ? (

                            <p className="text-information">{customPizzasError}</p>

                        ) : customPizzas.length > 0 ? (
                            
                            <ul className="dashboard-list list--custom-pizza">

                                {customPizzas.map((pizza) => (

                                    <li key={pizza.id} className="list-item--custom-pizza">

                                        <p className="details-label">La {pizza.name}</p>

                                        <p> {pizza.description} </p>

                                    </li>
                                ))}

                            </ul>

                        ) : (
                            <>
                                <p>Vous n'avez aucune pizza créée de votre part pour l'instant...</p>

                                <div className="button-container--add button-center">

                                    <Link title={"Ajouter une nouvelle pizza"} className="default-button default-button--add" to={"/dashboard/pizzas/custom/new"}> Créer une nouvelle pizza customisée </Link>

                                </div>
                            </>
                           

                        )}
                        
                    </div>


                </div>

                <div className="dashboard-element">

                    <p className="details-label">Vos pizzas favorites :</p>

                    <div className="dashboard-list-container">

                        {pizzasFavoriteLoading ? (

                            <p className="text-information">Chargement de vos favoris...</p>

                        ) : pizzasFavoriteError ? (

                            <p className="text-information">{pizzasFavoriteError}</p>

                        ) : pizzasFavorite.length > 0 ? (

                            <ul className="dashboard-list list--favorite-pizza">

                                {pizzasFavorite.map((pizza) => (

                                    <li key={pizza.id} className="list-item--favorite-pizza">

                                        <img className="detail-image" width="120px" src={pizza.imageURL} alt={pizza.name} />

                                        <p className="details-label">La {pizza.name}</p>

                                    </li>
                                ))}

                            </ul>

                        ) : (

                            <p className="text-information">Vous n'avez aucune pizza favorite pour le moment. Cherchez-en une ! et ajoutez-la à vos favoris.</p>
                        
                        )}

                    </div>
            
                </div>

            </div>
        </>
    );
}

export default MainUserHome;
