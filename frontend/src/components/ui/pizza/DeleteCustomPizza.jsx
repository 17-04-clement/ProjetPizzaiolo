function DeleteCustomPizza({ pizzaId, handleDeleteCustomPizza, handleClose, isSubmitting }) {

    return (
        <>
            <h2 className="modal-title">Supprimer de ces créations...</h2>

            <p className="modal-text">Êtes-vous sûr de vouloir supprimer cette pizza de vos créations ?</p>

            <div className="modal-confirm-container">

                <button className="modal__confirm-button" onClick={() => handleDeleteCustomPizza(pizzaId)} disabled={isSubmitting}>
                    {isSubmitting ? "Suppression..." : "Oui"}
                </button>
                
                <button className="modal__cancel-button" onClick={handleClose} disabled={isSubmitting}>
                    {isSubmitting ? "Non..." : "Non"}
                </button>

            </div>
        </>
    );

}

export default DeleteCustomPizza;
