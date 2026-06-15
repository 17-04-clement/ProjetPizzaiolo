import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom'

import Header from '../components/Header'
import Footer from '../components/Footer'

import { getUsers, strUpperCaseFirst, birthdayFormatting } from "../utils/helpers";

function PizzaSingUpPage(){
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        lastNameUser: "",
        firstNameUser: "",
        pseudoUser: "",
        emailUser: "",
        passwordUser: "",
        passwordConfirmUser: "",
        birthdayUser: "",
        sexUser: "",
        phoneUser: "",
        postalCodeUser: ""
    });

    const [error, setError] = useState("");

    function saveUsers(user) {
        localStorage.setItem("users", JSON.stringify(user));
        localStorage.setItem("userCurent", JSON.stringify(user));
    }

    function register(userData) {
        const users = getUsers();

        // vérifier si user existe déjà
        const exists = users.find((u) => u.emailUser === userData.emailUser);

        if (exists) {
            setError("Il existe déjà un compte utilisateur associé à cet email, veuillez réessayer avec une autre adresse mail s'il vous plait...");
            return;
        }

        const newUser = userData;

        const updatedUsers = [...users, newUser];

        saveUsers(updatedUsers);

        return newUser;
    }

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

    const handleSubmit = (event) => {
        event.preventDefault(); // empêche le rechargement de la page

        if (formData.passwordUser !== formData.passwordConfirmUser) {
            setError("Les mots de passe ne correspondent pas, veuillez réessayer s'il vous plait...");
            return;
        }

        setError("");

        // Mise en forme de quelques données...
        const userData = {
            ...formData,
            lastNameUser: `${strUpperCaseFirst(formData.lastNameUser)}`,
            firstNameUser: `${strUpperCaseFirst(formData.firstNameUser)}`,
            pseudoUser: `${strUpperCaseFirst(formData.pseudoUser)}`,
            birthdayUser: `${birthdayFormatting(formData.birthdayUser)}`,
            phoneUser: `+33${formData.phoneUser}`,
        };

        // fonction de test avec le localstorage
        let response = register(userData)

        // Quand je ferais avec le backend il faudra faire avec : fetch(..., { body: JSON.stringify(userData) })

        if(response){
            localStorage.setItem("userCurent", JSON.stringify(userData));
            navigate("/dashboard")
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
                            <input className="inputformUser" type="text" id='pseudoUser' name='pseudoUser' maxLength="30" placeholder="Votre pseudo" value={formData.pseudo} onChange={handleChange} required/>
                        </div>

                        <div className="inputLabelContainer">
                            <label className="labelUser" htmlFor="emailUser">Email :</label>
                            <input className="inputformUser" type="email" id='emailUser' name='emailUser' maxLength="75" autoComplete="email" placeholder="Votre email" value={formData.email} onChange={handleChange} required/>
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
                            <input className="inputformUser" type="date" id="birthdayUser" name="birthdayUser" value={formData.birthday} onChange={handleChange} required/>
                        </div>

                        <div className="inputLabelContainer">
                            <label className="labelUser" htmlFor="sexHomme">Sexe :</label>
                            <div className="sexeContainerRadio">
                                <div>
                                    <label htmlFor="sexHomme">Homme</label>
                                    <input className="inputformUser" type="radio" id='sexHomme' name='sexUser' value="homme" checked={formData.sexUser === "homme"} onChange={handleChange} required/>
                                </div>
                                <div>
                                    <label htmlFor="sexFemme">Femme</label>
                                    <input className="inputformUser" type="radio" id='sexFemme' name='sexUser' value="femme" checked={formData.sexUser === "femme"} onChange={handleChange} required/>
                                </div>
                            </div>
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

                        <p> 🍕 Une fois vos informations remplies, inscrivez-vous en appuyant sur le bouton ci-dessous et devenir un vrai pizzaiolo ! 🍕</p>

                        <button type="submit" className="buttonSubmitFormUser"> S'inscrire </button>
                    </div>

                </form>

            </main>

            <Footer/>
        </>
    )
}

export default PizzaSingUpPage