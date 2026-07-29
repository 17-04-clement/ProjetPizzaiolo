function AdminDeleteUser({ userSelected, handleSubmitDelete, handleClose, isSubmitting }){
    
    return (
        <>
            <h2 className="h2TitleModal">Supprimer un utilisateur...</h2>
                            
            <p className="pModal">Voulez vous vraiment supprimer l'Utilisateur {userSelected.userName} ?</p>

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

export default AdminDeleteUser;
