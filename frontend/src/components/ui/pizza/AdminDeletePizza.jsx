function AdminDeletePizza({ pizzaSelected, handleSubmitDelete, handleClose, isSubmitting }){
    
    return (
        <>
            <h2 className="modal-title">Supprimer une pizza...</h2>

            <p className="modal-text">Voulez vous vraiment supprimer la Pizza {pizzaSelected.name} ?</p>

            <div className="modal-confirm-container">

                <button className="modal__confirm-button" onClick={handleSubmitDelete} disabled={isSubmitting}>
                    {isSubmitting ? "Oui..." : "Oui"}
                </button>

                <button className="modal__cancel-button" onClick={handleClose} disabled={isSubmitting}>
                    {isSubmitting ? "Non..." : "Non"}
                </button>

            </div>
        </>
    );
}

export default AdminDeletePizza;
