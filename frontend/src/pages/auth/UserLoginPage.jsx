import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import { useAuth } from "@/hooks/useAuth";
import { loginUser } from '@/api/UserApi';

function UserLoginPage(){

    const navigate = useNavigate();
    const { login } = useAuth();

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        emailUser: "",
        passwordUser: ""
    });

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

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const result = await loginUser({
                email: formData.emailUser,
                password: formData.passwordUser
            });

            login(result.user, result.token);

            navigate("/dashboard");

        } catch {
            setError("Email ou mot de passe incorrect");
        }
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
                            <input className="inputformUser" type="email" id='emailUser' name='emailUser' maxLength="75" autoComplete="email" placeholder="Votre email" value={formData.emailUser} onChange={handleChange} required/>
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
    );
}

export default UserLoginPage;
