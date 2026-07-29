function AdminDeletePizza({ pizzaSelected, handleSubmitDelete, handleClose, isSubmitting }){
    
    return (
        <>
            <h2 className="h2TitleModal">Supprimer une pizza...</h2>
                            
            <p>Voulez vous vraiment supprimer la Pizza {pizzaSelected.name} ?</p>

            <div className="buttonContainerConfirm">

                <button className="buttonYes" onClick={handleSubmitDelete} disabled={isSubmitting}>
                    {isSubmitting ? "Oui..." : "Oui"}
                </button>

                <button className="buttonNo" onClick={handleClose} disabled={isSubmitting}>
                    {isSubmitting ? "Non..." : "Non"}
                </button>

            </div>
        </>
    );
}

export default AdminDeletePizza;
