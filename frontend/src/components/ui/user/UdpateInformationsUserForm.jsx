function UdpateInformationsUserForm({ formValues, handleSubmit, handleChange, isSubmitting, formatBirthDateForInput, formatPhoneNumberInput, serverError }){

    return (
        <>
            <form onSubmit={handleSubmit} className="formUserUpdateProfile">
                                        
                <div className="pizzaDetailList">
                    
                    <label className="pizzaDetailLabel" htmlFor="lastName">Nom :</label>
                    <input className="pizzaDetailValue" type="text" id="lastName" name="lastName" maxLength="30" placeholder="Votre nom" value={formValues.lastName} onChange={handleChange} required/>
                    
                    <label className="pizzaDetailLabel" htmlFor="firstName">Prénom :</label>
                    <input className="pizzaDetailValue" type="text" id="firstName" name="firstName" maxLength="30" placeholder="Votre prénom" value={formValues.firstName} onChange={handleChange} required/>
                    
                    <label className="pizzaDetailLabel" htmlFor="userName">Pseudo :</label>
                    <input className="pizzaDetailValue" type="text" id="userName" name="userName" maxLength="30" autoComplete="username" placeholder="Votre pseudo" value={formValues.userName} onChange={handleChange} required/>
                    
                    <label className="pizzaDetailLabel" htmlFor="email">Email :</label>
                    <input className="pizzaDetailValue" type="email" id="email" name="email" maxLength="75" autoComplete="email" placeholder="Votre email" value={formValues.email} onChange={handleChange} required/>
                    
                    <label className="pizzaDetailLabel" htmlFor="birthDate">Date de naissance :</label>
                    <input className="pizzaDetailValue dateInput" type="date" id="birthDate" name="birthDate" value={formatBirthDateForInput(formValues.birthDate) || ""} onChange={handleChange} required/>
                    
                    <label className="pizzaDetailLabel" htmlFor="gender">Sexe :</label>
                    <select className="pizzaDetailValue" id="gender" name="gender" value={formValues.gender} onChange={handleChange} required>
                        <option value="">Sélectionnez...</option>
                        <option value="Male">Homme</option>
                        <option value="Female">Femme</option>
                        <option value="Other">Autre</option>
                        <option value="Unknown">Inconnu</option>
                    </select>
                    
                    <label className="pizzaDetailLabel" htmlFor="phoneNumber">Téléphone (+33) :</label>
                    <input className="pizzaDetailValue" type="tel" id="phoneNumber" name="phoneNumber" maxLength="9" placeholder="123456789" pattern="[0-9]{9}" inputMode="numeric" value={formatPhoneNumberInput(formValues.phoneNumber) || ""} onChange={handleChange} required/>
                    
                    <label className="pizzaDetailLabel" htmlFor="postalCode">Code Postal :</label>
                    <input className="pizzaDetailValue" type="text" id="postalCode" name="postalCode" maxLength="5" placeholder="00000" pattern="[0-9]{5}" inputMode="numeric" value={formValues.postalCode} onChange={handleChange} required/>
                    
                </div>
                
                <div className="pizzaDetailButtonContainer pizzaDetailButtonContainerError">

                    {serverError && <p className="errorMessage errorServerMessage">{serverError}</p>}
                    
                    <button className="pizzaUpdateProfileButton" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Sauvegarde des informations..." : "Sauvegarder mes informations "}
                    </button>
                    
                </div>
            
            </form>
        </>
    );
}

export default UdpateInformationsUserForm;
