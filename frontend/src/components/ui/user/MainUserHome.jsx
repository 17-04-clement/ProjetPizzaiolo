function MainUserHome({ pizzaDuJour, pizzasFavorite, pizzasFavoriteLoading, pizzasFavoriteError }) {

    return (
        <>
            <div className="dashboardUserGrid">
                    
                <div className="PizzaDivGrid">

                    <p className="pizzaDetailLabel">La Pizza du jour :</p>

                    <div className="pizzaListContainer">

                        <ul className="pizzaList pizzaListToday">

                            <li className="pizzaItem">La {pizzaDuJour.name}</li>

                            <li className="pizzaItem">{pizzaDuJour.description}</li>

                            <li className="pizzaItem"><img className="pizzaDetailImage" src={pizzaDuJour.imageURL} alt={pizzaDuJour.name} /> </li>

                        </ul>
            
                    </div>

                </div>

                <div className="PizzaDivGrid">

                    <p className="pizzaDetailLabel">Vos pizzas créée :</p>

                    <div className="pizzaListContainer">

                        <p>Vous n'avez aucune pizza créée de votre part pour l'instant... (en cours de développement)</p>

                    </div>


                </div>

                <div className="PizzaDivGrid">

                    <p className="pizzaDetailLabel">Vos pizzas favorites :</p>

                    <div className="pizzaListContainer">

                        {pizzasFavoriteLoading ? (

                            <p className="PLoadingOrError">Chargement de vos favoris...</p>

                        ) : pizzasFavoriteError ? (

                            <p className="PLoadingOrError">{pizzasFavoriteError}</p>

                        ) : pizzasFavorite.length > 0 ? (

                            <ul className="pizzaList pizzaListFavorite">

                                {pizzasFavorite.map((pizza) => (

                                    <li key={pizza.id} className="favoritePizzaItem">

                                        <img className="pizzaDetailImage pizzaDetailImageUserHome" src={pizza.imageURL} alt={pizza.name} />

                                        <p className="pizzaDetailLabel">La {pizza.name}</p>

                                    </li>
                                ))}

                            </ul>

                        ) : (

                            <p className="PLoadingOrError">Vous n'avez aucune pizza favorite pour le moment. Cherchez-en une ! et ajoutez-la à vos favoris.</p>
                        
                        )}

                    </div>
            
                </div>

            </div>
        </>
    );
}

export default MainUserHome;
