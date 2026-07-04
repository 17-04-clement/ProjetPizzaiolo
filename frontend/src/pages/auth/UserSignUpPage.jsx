import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import { useAuth } from '@/hooks/useAuth';
import { capitalizeFirstLetter } from '@/utils/helpers';
import { saveUser, loginUser } from '@/api/UserApi';

function UserSignUpPage(){

    const navigate = useNavigate();
    const { login } = useAuth();

    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        lastNameUser: "",
        firstNameUser: "",
        pseudoUser: "",
        emailUser: "",
        passwordUser: "",
        passwordConfirmUser: "",
        birthdayUser: "",
        genderUser: "",
        phoneUser: "",
        postalCodeUser: ""
    });

    function handleChange(e) {
        const { name, value, type, checked } = e.target;

        let newValue = value;

        if (name === "phoneUser") {
            newValue = value.replace(/\D/g, "").slice(0, 10);
        }

        if (name === "postalCodeUser") {
            newValue = value.replace(/\D/g, "").slice(0, 5);
        }

        if (name === "passwordUser" || name === "passwordConfirmUser" || name === "emailUser"){
            setError("");
        }

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : newValue,
        }));
    }

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        if (formData.passwordUser !== formData.passwordConfirmUser) {
            setError("Les mots de passe ne correspondent pas");
            return;
        }

        setIsSubmitting(true);
        setError("");

        try {
            const registerPayload = {
                lastName: capitalizeFirstLetter(formData.lastNameUser),
                firstName: capitalizeFirstLetter(formData.firstNameUser),
                userName: capitalizeFirstLetter(formData.pseudoUser),
                email: formData.emailUser,
                password: formData.passwordUser,
                birthDate: formData.birthdayUser,
                gender: formData.genderUser,
                phoneNumber: `+33${formData.phoneUser}`,
                postalCode: formData.postalCodeUser
            };

            await saveUser(registerPayload);

            const result = await loginUser({
                email: registerPayload.email,
                password: registerPayload.password
            });

            await login(result.user, result.token);

            navigate("/dashboard");

        } catch (error) {
            setError(error.message || "Une erreur est survenue pendant l'inscription");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <Header text="Inscription" style={"headerContainer"}>
                
                <Link title="Retour à l'accueil" className="backToHome" to="/"><span className="arrow"></span></Link>

            </Header>

            <main>

                <form onSubmit={handleSubmit} className="formUserContainer">

                    <p> 🍕 Créez-vous un compte pour devenir un vrai pizzaiolo !!! 🍕 </p>

                    <div className="inputsContainerInscription">

                        <div className="inputLabelContainer">
                            <label className="labelUser" htmlFor="lastNameUser">Nom :</label>
                            <input className="inputformUser" type="text" id='lastNameUser' name='lastNameUser' maxLength="30" placeholder="Votre nom" value={formData.lastNameUser} onChange={handleChange} required/>
                        </div>

                        <div className="inputLabelContainer">
                            <label className="labelUser" htmlFor="firstNameUser">Prénom :</label>
                            <input className="inputformUser" type="text" id='firstNameUser' name='firstNameUser' maxLength="30" placeholder="Votre prénom" value={formData.firstNameUser} onChange={handleChange} required/>
                        </div>

                        <div className="inputLabelContainer">
                            <label className="labelUser" htmlFor="pseudoUser">Pseudo :</label>
                            <input className="inputformUser" type="text" id='pseudoUser' name='pseudoUser' maxLength="30" placeholder="Votre pseudo" value={formData.pseudoUser} onChange={handleChange} required/>
                        </div>

                        <div className="inputLabelContainer">
                            <label className="labelUser" htmlFor="emailUser">Email :</label>
                            <input className="inputformUser" type="email" id='emailUser' name='emailUser' maxLength="75" autoComplete="email" placeholder="Votre email" value={formData.emailUser} onChange={handleChange} required/>
                        </div>

                        <div className="inputLabelContainer">
                            <label className="labelUser" htmlFor="passwordUser">Mot de passe :</label>
                            <input className="inputformUser" type="password" id='passwordUser' name='passwordUser' maxLength="50" autoComplete="new-password" placeholder="Votre mot de passe" value={formData.passwordUser} onChange={handleChange} required/>
                        </div>

                        <div className="inputLabelContainer">
                            <label className="labelUser" htmlFor='passwordConfirmUser'>Confirmation Mot de passe :</label>
                            <input className="inputformUser" type="password" id='passwordConfirmUser' name='passwordConfirmUser' maxLength="50" autoComplete="new-password" placeholder="Confirmation du mot passe" value={formData.passwordConfirmUser} onChange={handleChange} required/>
                        </div>

                        <div className="inputLabelContainer">
                            <label className="labelUser" htmlFor='birthdayUser'>Date de naissance :</label>
                            <input className="inputformUser" type="date" id="birthdayUser" name="birthdayUser" value={formData.birthdayUser} onChange={handleChange} required/>
                        </div>

                        <div className="inputLabelContainer">
                            <label className="labelUser" htmlFor="genderUser">Sexe :</label>
                            <select className="inputformUser" id="genderUser" name="genderUser" value={formData.genderUser} onChange={handleChange} required>
                                <option value="">Sélectionnez...</option>
                                <option value="Male">Homme</option>
                                <option value="Female">Femme</option>
                                <option value="Other">Autre</option>
                                <option value="Unknown">Inconnu</option>
                            </select>
                        </div>

                        <div className="inputLabelContainer">
                            <label className="labelUser" htmlFor="phoneUser">Téléphone (+33) :</label>
                            <input className="inputformUser" type="tel" id='phoneUser' name='phoneUser' maxLength="9" placeholder="123456789" pattern="[0-9]{9}" inputMode="numeric" value={formData.phoneUser} onChange={handleChange} required/>
                        </div>

                        <div className="inputLabelContainer">
                            <label className="labelUser" htmlFor="postalCodeUser">Code Postal :</label>
                            <input className="inputformUser" type="text" id='postalCodeUser' name='postalCodeUser' maxLength="5" placeholder="00000" pattern="[0-9]{5}" inputMode="numeric" value={formData.postalCodeUser} onChange={handleChange} required/>
                        </div>

                    </div>

                    <div className="btnSoumissionForm">

                        {error && <p className="errorMessage">{error}</p>}

                        <p> 🍕 Note : conservez votre mot de passe dans un endroit sûr, comme un gestionnaire de mots de passe, car il sera nécessaire pour le modifier !!! 🍕</p>
                        <p> 🍕 Une fois vos informations remplies, inscrivez-vous en appuyant sur le bouton ci-dessous et devenir un vrai pizzaiolo ! 🍕</p>

                        <button type="submit" className="buttonSubmitFormUser" disabled={isSubmitting}>
                            {isSubmitting ? "Inscription..." : "S'inscrire"}
                        </button>
                    </div>

                </form>

            </main>

            <Footer/>
        </>
    );
}

export default UserSignUpPage;
