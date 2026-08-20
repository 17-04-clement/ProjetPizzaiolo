function DeleteFavoritePizza({ pizzaId, handleDeleteFavorite, handleClose, isSubmitting, }) {

    return (
        <>
            <h2 className="modal-title">Supprimer des favoris...</h2>

            <p className="modal-text">Êtes-vous sûr de vouloir supprimer cette pizza de vos favoris ?</p>

            <div className="modal-confirm-container">

                <button className="modal__confirm-button" onClick={() => handleDeleteFavorite(pizzaId)} disabled={isSubmitting}>
                    {isSubmitting ? "Suppression..." : "Oui"}
                </button>
                
                <button className="modal__cancel-button" onClick={handleClose} disabled={isSubmitting}>
                    {isSubmitting ? "Non..." : "Non"}
                </button>

            </div>
        </>
    );
}

export default DeleteFavoritePizza;

    