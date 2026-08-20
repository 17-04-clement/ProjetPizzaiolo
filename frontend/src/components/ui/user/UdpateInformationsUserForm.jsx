function UdpateInformationsUserForm({ formValues, handleSubmit, handleChange, isSubmitting, formatBirthDateForInput, formatPhoneNumberInput, serverError }){

    return (
        <>
            <form className="form-update" onSubmit={handleSubmit}>
                                        
                <div className="details-collection">
                    
                    <label className="details-label" htmlFor="lastName">Nom :</label>
                    <input className="details-value" type="text" id="lastName" name="lastName" maxLength="30" placeholder="Votre nom" value={formValues.lastName} onChange={handleChange} required/>
                    
                    <label className="details-label" htmlFor="firstName">Prénom :</label>
                    <input className="details-value" type="text" id="firstName" name="firstName" maxLength="30" placeholder="Votre prénom" value={formValues.firstName} onChange={handleChange} required/>
                    
                    <label className="details-label" htmlFor="userName">Pseudo :</label>
                    <input className="details-value" type="text" id="userName" name="userName" maxLength="30" autoComplete="username" placeholder="Votre pseudo" value={formValues.userName} onChange={handleChange} required/>
                    
                    <label className="details-label" htmlFor="email">Email :</label>
                    <input className="details-value" type="email" id="email" name="email" maxLength="75" autoComplete="email" placeholder="Votre email" value={formValues.email} onChange={handleChange} required/>
                    
                    <label className="details-label" htmlFor="birthDate">Date de naissance :</label>
                    <input className="details-value" type="date" id="birthDate" name="birthDate" value={formatBirthDateForInput(formValues.birthDate) || ""} onChange={handleChange} required/>
                    
                    <label className="details-label" htmlFor="gender">Sexe :</label>
                    <select className="details-value" id="gender" name="gender" value={formValues.gender} onChange={handleChange} required>
                        <option value="">Sélectionnez...</option>
                        <option value="Male">Homme</option>
                        <option value="Female">Femme</option>
                        <option value="Other">Autre</option>
                        <option value="Unknown">Inconnu</option>
                    </select>
                    
                    <label className="details-label" htmlFor="phoneNumber">Téléphone (+33) :</label>
                    <input className="details-value" type="tel" id="phoneNumber" name="phoneNumber" maxLength="9" placeholder="123456789" pattern="[0-9]{9}" inputMode="numeric" value={formatPhoneNumberInput(formValues.phoneNumber) || ""} onChange={handleChange} required/>
                    
                    <label className="details-label" htmlFor="postalCode">Code Postal :</label>
                    <input className="details-value" type="text" id="postalCode" name="postalCode" maxLength="5" placeholder="00000" pattern="[0-9]{5}" inputMode="numeric" value={formValues.postalCode} onChange={handleChange} required/>
                    
                </div>
                
                <div className="actions-button-container actions-error-container">

                    {serverError && <p className="error-message">{serverError}</p>}
                    
                    <button className="action-button" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Sauvegarde des informations..." : "Sauvegarder mes informations "}
                    </button>
                    
                </div>
            
            </form>
        </>
    );
}

export default UdpateInformationsUserForm;
