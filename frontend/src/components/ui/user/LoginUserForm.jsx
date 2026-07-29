function LoginUserForm({ formData, handleSubmit, handleChange, isSubmitting, error, serverError }){

    return (
        <>
            <form onSubmit={handleSubmit} className="formUserContainer formUserContainerConnexion"> 

                <p> 🍕 Connectez-vous à votre compte pour devenir un vrai pizzaiolo !!! 🍕 </p>

                <div className="inputsContainerConnexion">

                    <div className="inputLabelContainer inputLabelContainerConnexion">
                        <label className="labelUser labelUserConnexion" htmlFor="emailUser">Email :</label>
                        <input className="inputformUser" type="email" id="emailUser" name="emailUser" maxLength="75" autoComplete="email" placeholder="Votre email" value={formData.emailUser} onChange={handleChange} required/>
                    </div>

                    <div className="inputLabelContainer inputLabelContainerConnexion">
                        <label className="labelUser labelUserConnexion" htmlFor="passwordUser">Mot de passe :</label>
                        <input className="inputformUser" type="password" id="passwordUser" name="passwordUser" maxLength="50" autoComplete="new-password" placeholder="Votre mot de passe" value={formData.passwordUser} onChange={handleChange} required/>
                    </div>

                </div>

                <div className="btnSoumissionForm">
                    
                    {serverError && <p className="errorMessage errorServerMessage">{serverError}</p>}
                    {error && <p className="errorMessage">{error}</p>}

                    <p> 🍕 Une fois vos informations remplies, connectez-vous en appuyant sur le bouton ci-dessous et devenir un vrai pizzaiolo ! 🍕</p>

                    <button type="submit" className="buttonSubmitFormUser" disabled={Boolean(isSubmitting)} aria-busy={Boolean(isSubmitting)}> 
                        {isSubmitting ? "Connexion..." : "Se connecter"}
                    </button>
                
                </div>

            </form>
        </>
    );
}

export default LoginUserForm;
