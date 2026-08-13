function PizzaFavoriteModal({ pizzaSelected, handleAddFavorite, handleClose, isSubmitting, status,}) {

    const hasError = status?.type === 'error';
    const isSuccess = status?.type === 'success';

    return (
        <>
            <h2 className="h2TitleModal">Ajouter aux favoris...</h2>

            {!isSuccess ? (
                <>
                    <p>Voulez-vous ajouter la pizza {pizzaSelected?.name} à vos favoris ?</p>

                    <div className="buttonContainerConfirm">
                        <button className="buttonYes" onClick={(event) => handleAddFavorite(pizzaSelected, event)} disabled={isSubmitting}>
                            {isSubmitting ? "Oui..." : "Oui"}
                        </button>

                        <button className="buttonNo" onClick={handleClose} disabled={isSubmitting}>
                            {isSubmitting ? "Non..." : "Non"}
                        </button>
                    </div>

                    {hasError && (
                        <p className="pModalServerError" style={{ marginTop: '12px' }}>
                            {status.message}
                        </p>
                    )}
                </>
            ) : (
                <>
                    <p>✅ Pizza ajoutée à vos favoris avec succès !</p>

                    <div className="buttonContainerConfirm" style={{ justifyContent: 'center', marginTop: '12px' }}>
                        <button className="buttonYes" onClick={handleClose}>
                            Fermer
                        </button>
                    </div>
                </>
            )}
        </>
    );
}

export default PizzaFavoriteModal;
