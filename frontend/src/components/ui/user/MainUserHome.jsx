function MainUserHome({ pizzaDuJour, pizzasFavorite, pizzasFavoriteLoading, pizzasFavoriteError }) {

    return (
        <>
            <div className="dashboard--user">
                    
                <div className="dashboard-element">

                    <p className="details-label">La Pizza du jour :</p>

                    <div className="dashboard-list-container">

                        <ul className="dashboard-list list--today-pizza">

                            <li className="list-item--today-pizza">La {pizzaDuJour.name}</li>

                            <li className="list-item--today-pizza">{pizzaDuJour.description}</li>

                            <li className="list-item--today-pizza"><img className="detail-image" src={pizzaDuJour.imageURL} alt={pizzaDuJour.name} /> </li>

                        </ul>
            
                    </div>

                </div>

                <div className="dashboard-element">

                    <p className="details-label">Vos pizzas créée :</p>

                    <div className="dashboard-list-container">

                        <p>Vous n'avez aucune pizza créée de votre part pour l'instant... (en cours de développement)</p>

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
