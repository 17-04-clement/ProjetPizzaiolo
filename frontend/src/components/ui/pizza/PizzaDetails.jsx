function PizzaDetails({ pizza }){

    return (
        <>
            <div className="details-container">

                <dl className="details-collection">

                    <dt className="details-label">Nom de la pizza :</dt>
                    <dd className="details-value">{pizza.name}</dd>

                    <dt className="details-label">Prix :</dt>
                    <dd className="details-value">{pizza.price.toFixed(2)} €</dd>

                    <dt className="details-label">Gluten :</dt>
                    <dd className="details-value">{pizza.ContainsGluten ? "Oui" : "Non"}</dd>

                    <dt className="details-label">Description :</dt>
                    <dd className="details-value">{pizza.description}</dd>

                    <dt className="details-label">Ingrédients :</dt>
                    <dd className="details-value">{pizza.ingredients}</dd>

                    <dt className="details-label">Image :</dt>
                    <dd className="details-value"><img className="detail-image" src={pizza.imageURL} alt={pizza.name} /></dd>

                </dl>

            </div>
        </>
    );
}

export default PizzaDetails;
