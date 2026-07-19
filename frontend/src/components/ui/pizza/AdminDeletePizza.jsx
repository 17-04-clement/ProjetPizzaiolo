function AdminDeletePizza({ pizzaSelected, handleSubmitDelete, handleClose }){
    
    return (
        <>
            <h2 className="h2TitleModal">Supprimer une pizza...</h2>
                            
            <p>Voulez vous vraiment supprimer la Pizza {pizzaSelected.name} ?</p>

            <div className="buttonContainerConfirm">

                <button className="buttonYes" onClick={handleSubmitDelete}>Oui</button>

                <button className="buttonNo" onClick={handleClose}>Non</button>

            </div>
        </>
    );
}

export default AdminDeletePizza;
