function DeleteFavoritePizza({ pizzaId, handleDeleteFavorite, handleClose, isSubmitting, }) {

    return (
        <>
            <h2 className="h2TitleModal">Supprimer des favoris...</h2>

            <p>Êtes-vous sûr de vouloir supprimer cette pizza de vos favoris ?</p>

            <div className="buttonContainerConfirm">

                <button className="buttonYes" onClick={() => handleDeleteFavorite(pizzaId)} disabled={isSubmitting}>
                    {isSubmitting ? "Suppression..." : "Oui"}
                </button>
                
                <button className="buttonNo" onClick={handleClose} disabled={isSubmitting}>
                    {isSubmitting ? "Non..." : "Non"}
                </button>

            </div>
        </>
    );
}

export default DeleteFavoritePizza;

    