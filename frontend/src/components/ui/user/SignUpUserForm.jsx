function SignUpUserForm({ formData, handleSubmit, handleChange, isSubmitting, error, serverError }){

    return (
        <>
            <form onSubmit={handleSubmit} className="auth-form">

                <p> 🍕 Créez-vous un compte pour devenir un vrai pizzaiolo !!! 🍕 </p>

                <div className="register-container">

                    <div className="form-field">
                        <label className="form-field__label" htmlFor="lastNameUser">Nom :</label>
                        <input className="form-field__input" type="text" id="lastNameUser" name="lastNameUser" maxLength="30" placeholder="Votre nom" value={formData.lastNameUser} onChange={handleChange} required/>
                    </div>

                    <div className="form-field">
                        <label className="form-field__label" htmlFor="firstNameUser">Prénom :</label>
                        <input className="form-field__input" type="text" id="firstNameUser" name="firstNameUser" maxLength="30" placeholder="Votre prénom" value={formData.firstNameUser} onChange={handleChange} required/>
                    </div>

                    <div className="form-field">
                        <label className="form-field__label" htmlFor="pseudoUser">Pseudo :</label>
                        <input className="form-field__input" type="text" id="pseudoUser" name="pseudoUser" maxLength="30" placeholder="Votre pseudo" value={formData.pseudoUser} onChange={handleChange} required/>
                    </div>

                    <div className="form-field">
                        <label className="form-field__label" htmlFor="emailUser">Email :</label>
                        <input className="form-field__input" type="email" id="emailUser" name="emailUser" maxLength="75" autoComplete="email" placeholder="Votre email" value={formData.emailUser} onChange={handleChange} required/>
                    </div>

                    <div className="form-field">
                        <label className="form-field__label" htmlFor="passwordUser">Mot de passe :</label>
                        <input className="form-field__input" type="password" id="passwordUser" name="passwordUser" maxLength="50" autoComplete="new-password" placeholder="Votre mot de passe" value={formData.passwordUser} onChange={handleChange} required/>
                    </div>

                    <div className="form-field">
                        <label className="form-field__label" htmlFor="passwordConfirmUser">Confirmation Mot de passe :</label>
                        <input className="form-field__input" type="password" id="passwordConfirmUser" name="passwordConfirmUser" maxLength="50" autoComplete="new-password" placeholder="Confirmation du mot passe" value={formData.passwordConfirmUser} onChange={handleChange} required/>
                    </div>

                    <div className="form-field">
                        <label className="form-field__label" htmlFor="birthdayUser">Date de naissance :</label>
                        <input className="form-field__input" type="date" id="birthdayUser" name="birthdayUser" value={formData.birthdayUser} onChange={handleChange} required/>
                    </div>

                    <div className="form-field">
                        <label className="form-field__label" htmlFor="genderUser">Sexe :</label>
                        <select className="form-field__input" id="genderUser" name="genderUser" value={formData.genderUser} onChange={handleChange} required>
                            <option value="">Sélectionnez...</option>
                            <option value="Male">Homme</option>
                            <option value="Female">Femme</option>
                            <option value="Other">Autre</option>
                            <option value="Unknown">Inconnu</option>
                        </select>
                    </div>

                    <div className="form-field">
                        <label className="form-field__label" htmlFor="phoneUser">Téléphone (+33) :</label>
                        <input className="form-field__input" type="tel" id="phoneUser" name="phoneUser" maxLength="9" placeholder="123456789" pattern="[0-9]{9}" inputMode="numeric" value={formData.phoneUser} onChange={handleChange} required/>
                    </div>

                    <div className="form-field">
                        <label className="form-field__label" htmlFor="postalCodeUser">Code Postal :</label>
                        <input className="form-field__input" type="text" id="postalCodeUser" name="postalCodeUser" maxLength="5" placeholder="00000" pattern="[0-9]{5}" inputMode="numeric" value={formData.postalCodeUser} onChange={handleChange} required/>
                    </div>

                </div>

                <div className="submit-button-container">

                    {serverError && <p className="error-message">{serverError}</p>}
                    {error && <p className="error-message">{error}</p>}

                    <p> 🍕 Note : conservez votre mot de passe dans un endroit sûr, comme un gestionnaire de mots de passe, car il sera nécessaire pour le modifier !!! 🍕</p>
                    <p> 🍕 Une fois vos informations remplies, inscrivez-vous en appuyant sur le bouton ci-dessous et devenir un vrai pizzaiolo ! 🍕</p>

                    <button type="submit" className="submit-button" disabled={Boolean(isSubmitting)} aria-busy={Boolean(isSubmitting)}>
                        {isSubmitting ? "Inscription..." : "S'inscrire"}
                    </button>
                </div>

            </form>
        </>
    );
}

export default SignUpUserForm;
