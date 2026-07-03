import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"

import Header from "../components/Header"
import Footer from "../components/Footer"
import UserMessageUpdate from "../components/UserMessageUpdate"

import { changePasswordUser } from "../api/UserApi";

function PizzaDetailUserUpdatePassword(){

    const navigate = useNavigate();

    const [messageUpdateUser, setMessageUpdateUser] = useState(false);
    const [error, setError] = useState("");

    const [formDataPassword, setFormDataPassword] = useState({
        currentPasswordUser: "",
        passwordUser: "",
        passwordConfirmUser: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "passwordUser" || name === "passwordConfirmUser" || name === "emailUser"){
            setError("");
        }

        setFormDataPassword((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    const handleSubmit = async(event) => {
        event.preventDefault();

        if (formDataPassword.passwordUser !== formDataPassword.passwordConfirmUser) {
            setError("Les nouveaux mots de passe ne correspondent pas");
            return;
        }

        try {
            const UsersPasswords = {
                currentPassword: formDataPassword.currentPasswordUser,
                newPassword: formDataPassword.passwordUser,
                confirmPassword: formDataPassword.passwordConfirmUser
            };
            
            const result = await changePasswordUser(UsersPasswords, localStorage.getItem("token"));

            if (result.success) {
                setMessageUpdateUser(true);
            } else {
                setError(result.message);
            }

        } catch (e) {
            console.error(e);
        }
    }

    useEffect(() => {
        if (!messageUpdateUser) return;

        const timer = setTimeout(() => {
            navigate("/dashboard/profile");
        }, 3000);

        return () => clearTimeout(timer);
    }, [messageUpdateUser, navigate]);

    return (
        <>
            <Header text={"Modifier mon mot de passe"} style={"headerContainer"}>

                <Link title="Retour à votre tableau de bord" className="backToHome" to="/dashboard/profile"><span className="arrow"></span></Link>

            </Header>

            <main className="pizzaDetailPage">

                <div className="pizzaDetailContainer">

                    {messageUpdateUser ? ( <UserMessageUpdate message="✅ Votre mot de passe a été mis à jour avec succès. ✅" />
                    ) : (
                        <form className="formUserUpdatePassword" onSubmit={handleSubmit}>

                            <div className="pizzaDetailList">

                                <label className="pizzaDetailLabel" htmlFor="currentPasswordUser">Mot de passe actuel :</label>
                                <input className="pizzaDetailValue" type="password" id='currentPasswordUser' name='currentPasswordUser' maxLength="50" autoComplete="current-password" placeholder="Votre mot de passe actuel" value={formDataPassword.currentPasswordUser} onChange={handleChange} required/>

                                <label className="pizzaDetailLabel" htmlFor="passwordUser">Nouveau mot de passe :</label>
                                <input className="pizzaDetailValue" type="password" id='passwordUser' name='passwordUser' maxLength="50" autoComplete="new-password" placeholder="Votre nouveau mot de passe" value={formDataPassword.passwordUser} onChange={handleChange} required/>

                                <label className="pizzaDetailLabel" htmlFor='passwordConfirmUser'>Confirmation du nouveau mot de passe :</label>
                                <input className="pizzaDetailValue" type="password" id='passwordConfirmUser' name='passwordConfirmUser' maxLength="50" autoComplete="new-password" placeholder="Confirmation du nouveau mot de passe" value={formDataPassword.passwordConfirmUser} onChange={handleChange} required/>

                            </div>

                            <div>
                                {error && <p className="errorMessage">{error}</p>}
                            </div>

                            <div className="pizzaDetailButtonContainer">

                                <button className="pizzaUpdateProfileButton" type="submit">Modifier mon mot de passe</button>

                            </div>

                        </form>
                    )}

                </div>
        
            </main>

            <Footer />
        </>
    )
}

export default PizzaDetailUserUpdatePassword