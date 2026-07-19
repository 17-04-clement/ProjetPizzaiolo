function PizzaDetails({ pizza }){

    return (
        <>
            <div className="pizzaDetailContainer">

                <dl className="pizzaDetailList">

                    <dt className="pizzaDetailLabel">Nom de la pizza :</dt>
                    <dd className="pizzaDetailValue">{pizza.name}</dd>

                    <dt className="pizzaDetailLabel">Prix :</dt>
                    <dd className="pizzaDetailValue">{pizza.price.toFixed(2)} €</dd>

                    <dt className="pizzaDetailLabel">Gluten :</dt>
                    <dd className="pizzaDetailValue">{pizza.ContainsGluten ? "Oui" : "Non"}</dd>

                    <dt className="pizzaDetailLabel">Description :</dt>
                    <dd className="pizzaDetailValue">{pizza.description}</dd>

                    <dt className="pizzaDetailLabel">Ingrédients :</dt>
                    <dd className="pizzaDetailValue">{pizza.ingredients}</dd>

                    <dt className="pizzaDetailLabel">Image :</dt>
                    <dd className="pizzaDetailValue"><img className="pizzaDetailImage" src={pizza.imageURL} alt={pizza.name} /></dd>

                </dl>

            </div>
        </>
    );
}

export default PizzaDetails;
