function PizzaFavoriteModal({ pizzaSelected, handleAddFavorite, handleClose, isSubmitting, status,}) {

    const hasError = status?.type === 'error';
    const isSuccess = status?.type === 'success';

    return (
        <>
            <h2 className="modal-title">Ajouter aux favoris...</h2>

            {!isSuccess ? (
                <>
                    <p className="modal-text">Voulez-vous ajouter la pizza {pizzaSelected?.name} à vos favoris ?</p>

                    <div className="modal-confirm-container">
                        <button className="modal__confirm-button" onClick={(event) => handleAddFavorite(pizzaSelected, event)} disabled={isSubmitting}>
                            {isSubmitting ? "Oui..." : "Oui"}
                        </button>

                        <button className="modal__cancel-button" onClick={handleClose} disabled={isSubmitting}>
                            {isSubmitting ? "Non..." : "Non"}
                        </button>
                    </div>

                    {hasError && (
                        <p className="modal-server-error" style={{ marginTop: '12px' }}>
                            {status.message}
                        </p>
                    )}
                </>
            ) : (
                <>
                    <p>✅ Pizza ajoutée à vos favoris avec succès !</p>

                    <div className="modal-confirm-container" style={{ justifyContent: 'center', marginTop: '12px' }}>
                        <button className="modal__confirm-button" onClick={handleClose}>
                            Fermer
                        </button>
                    </div>
                </>
            )}
        </>
    );
}

export default PizzaFavoriteModal;
