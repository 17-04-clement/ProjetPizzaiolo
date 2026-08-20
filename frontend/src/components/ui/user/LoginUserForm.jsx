function LoginUserForm({ formData, handleSubmit, handleChange, isSubmitting, error, serverError }){

    return (
        <>
            <form onSubmit={handleSubmit} className="auth-form"> 

                <p> 🍕 Connectez-vous à votre compte pour devenir un vrai pizzaiolo !!! 🍕 </p>

                <div className="login-container">

                    <div className="form-field">
                        <label className="form-field__label" htmlFor="emailUser">Email :</label>
                        <input className="form-field__input" type="email" id="emailUser" name="emailUser" maxLength="75" autoComplete="email" placeholder="Votre email" value={formData.emailUser} onChange={handleChange} required/>
                    </div>

                    <div className="form-field">
                        <label className="form-field__label" htmlFor="passwordUser">Mot de passe :</label>
                        <input className="form-field__input" type="password" id="passwordUser" name="passwordUser" maxLength="50" autoComplete="new-password" placeholder="Votre mot de passe" value={formData.passwordUser} onChange={handleChange} required/>
                    </div>

                </div>

                <div className="submit-button-container">
                    
                    {serverError && <p className="error-message">{serverError}</p>}
                    {error && <p className="error-message">{error}</p>}

                    <p> 🍕 Une fois vos informations remplies, connectez-vous en appuyant sur le bouton ci-dessous et devenir un vrai pizzaiolo ! 🍕</p>

                    <button type="submit" className="submit-button" disabled={Boolean(isSubmitting)} aria-busy={Boolean(isSubmitting)}> 
                        {isSubmitting ? "Connexion..." : "Se connecter"}
                    </button>
                
                </div>

            </form>
        </>
    );
}

export default LoginUserForm;
