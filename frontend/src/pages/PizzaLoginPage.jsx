import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom'

import Header from '../components/Header'
import Footer from '../components/Footer'

import { getUsers } from "../utils/helpers";

function PizzaLoginPage(){
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        emailUser: "",
        passwordUser: ""
    });

    const [error, setError] = useState("");

    function handleChange(e){
        const { name, value } = e.target;

        if (name === "passwordUser" || name === "emailUser"){
            setError("");
        }

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    const handleSubmit = (event) => {
        event.preventDefault(); // empêche le rechargement de la page
        
        const users = getUsers();

        // vérifier si user existe déjà
        const userExists = users.find((u) => u.emailUser === formData.emailUser);

        if(!userExists){
            setError("Cet adresse mail n'est associé à aucun compte utilisateur");
            return;
        }

        if(!(userExists.passwordUser === formData.passwordUser)){
            setError("Le mot de passe est incorrecte, veuillez réessayer s'il vous plait...");
            return;
        }

        localStorage.setItem("userCurent", JSON.stringify(userExists));
        navigate("/dashboard")

    };

    return (
        <>
            <Header text="Connexion" style={"headerContainer"}>
                
                <Link title="Retour à l'accueil" className="backToHome" to="/"><span className="arrow"></span></Link>
                
            </Header>

            <main>

                <form onSubmit={handleSubmit} className="formUserContainer formUserContainerConnexion"> 

                    <p> 🍕 Connectez-vous à votre compte pour devenir un vrai pizzaiolo !!! 🍕 </p>

                    <div className="inputsContainerConnexion">

                        <div className="inputLabelContainer inputLabelContainerConnexion">
                            <label className="labelUser labelUserConnexion" htmlFor="emailUser">Email :</label>
                            <input className="inputformUser" type="email" id='emailUser' name='emailUser' maxLength="75" autoComplete="email" placeholder="Votre email" value={formData.email} onChange={handleChange} required/>
                        </div>

                        <div className="inputLabelContainer inputLabelContainerConnexion">
                            <label className="labelUser labelUserConnexion" htmlFor="passwordUser">Mot de passe :</label>
                            <input className="inputformUser" type="password" id='passwordUser' name='passwordUser' maxLength="50" autoComplete="new-password" placeholder="Votre mot de passe" value={formData.passwordUser} onChange={handleChange} required/>
                        </div>

                    </div>

                    <div className="btnSoumissionForm">
                        
                        {error && <p className="errorMessage">{error}</p>}

                        <p> 🍕 Une fois vos informations remplies, connectez-vous en appuyant sur le bouton ci-dessous et devenir un vrai pizzaiolo ! 🍕</p>

                        <button type="submit" className="buttonSubmitFormUser"> Se connecter </button>
                    
                    </div>

                </form>

            </main>

            <Footer/>
        </>
    )
}

export default PizzaLoginPage