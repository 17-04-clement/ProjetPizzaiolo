function UdpatePasswordUserForm({ form, handleSubmit, handleChange, isSubmitting, error, serverError }){

    return (
        <form className="formUserUpdatePassword" onSubmit={handleSubmit}>
                            
            <div className="pizzaDetailList">
                
                <label className="pizzaDetailLabel" htmlFor="currentPasswordUser">Mot de passe actuel :</label>
                <input className="pizzaDetailValue" type="password" id="currentPasswordUser" name="currentPasswordUser" maxLength="50" autoComplete="current-password" placeholder="Votre mot de passe actuel" value={form.currentPasswordUser} onChange={handleChange} required/>
                
                <label className="pizzaDetailLabel" htmlFor="passwordUser">Nouveau mot de passe :</label>
                <input className="pizzaDetailValue" type="password" id="passwordUser" name="passwordUser" maxLength="50" autoComplete="new-password" placeholder="Votre nouveau mot de passe" value={form.passwordUser} onChange={handleChange} required/>
                
                <label className="pizzaDetailLabel" htmlFor="passwordConfirmUser">Confirmation du nouveau mot de passe :</label>
                <input className="pizzaDetailValue" type="password" id="passwordConfirmUser" name="passwordConfirmUser" maxLength="50" autoComplete="new-password" placeholder="Confirmation du nouveau mot de passe" value={form.passwordConfirmUser} onChange={handleChange} required/>
                
            </div>
            
            <div> {error && <p className="errorMessage">{error}</p>} </div> 
            
            <div className="pizzaDetailButtonContainer pizzaDetailButtonContainerError">

                {serverError && <p className="errorMessage errorServerMessage">{serverError}</p>}
                
                <button className="pizzaUpdateProfileButton" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Modification du mot de passe..." : "Modifier mon mot de passe"}
                </button> 
                
            </div> 

        </form>
    );
}

export default UdpatePasswordUserForm;
