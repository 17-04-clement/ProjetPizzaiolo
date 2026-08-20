function UdpatePasswordUserForm({ form, handleSubmit, handleChange, isSubmitting, error, serverError }){

    return (
        <form className="form-update" onSubmit={handleSubmit}>
                            
            <div className="details-collection">
                
                <label className="details-label" htmlFor="currentPasswordUser">Mot de passe actuel :</label>
                <input className="details-value" type="password" id="currentPasswordUser" name="currentPasswordUser" maxLength="50" autoComplete="current-password" placeholder="Votre mot de passe actuel" value={form.currentPasswordUser} onChange={handleChange} required/>
                
                <label className="details-label" htmlFor="passwordUser">Nouveau mot de passe :</label>
                <input className="details-value" type="password" id="passwordUser" name="passwordUser" maxLength="50" autoComplete="new-password" placeholder="Votre nouveau mot de passe" value={form.passwordUser} onChange={handleChange} required/>
                
                <label className="details-label" htmlFor="passwordConfirmUser">Confirmation du nouveau mot de passe :</label>
                <input className="details-value" type="password" id="passwordConfirmUser" name="passwordConfirmUser" maxLength="50" autoComplete="new-password" placeholder="Confirmation du nouveau mot de passe" value={form.passwordConfirmUser} onChange={handleChange} required/>
                
            </div>
            
             {error && <div> <p className="error-message">{error}</p> </div>} 
            
            <div className="actions-button-container actions-error-container">

                {serverError && <p className="error-message">{serverError}</p>}
                
                <button className="action-button" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Modification du mot de passe..." : "Modifier mon mot de passe"}
                </button> 
                
            </div> 

        </form>
    );
}

export default UdpatePasswordUserForm;
