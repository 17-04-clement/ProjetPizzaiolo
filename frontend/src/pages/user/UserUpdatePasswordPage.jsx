import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import UserMessageUpdate from '@/components/ui/UserMessageUpdate';

import { useAuth } from '@/hooks/useAuth';
import { changePasswordUser } from '@/api/UserApi';

function UserUpdatePasswordPage() {

    const navigate = useNavigate();
    const { token } = useAuth();

    const [messageUpdateUser, setMessageUpdateUser] = useState(false);
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        currentPasswordUser: "",
        passwordUser: "",
        passwordConfirmUser: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        // reset error si utilisateur modifie un champ
        if (
            name === "passwordUser" ||
            name === "passwordConfirmUser" ||
            name === "currentPasswordUser"
        ) {
            setError("");
        }

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (form.passwordUser !== form.passwordConfirmUser) {
            setError("Les nouveaux mots de passe ne correspondent pas");
            return;
        }

        try {
            const payload = {
                currentPassword: form.currentPasswordUser,
                newPassword: form.passwordUser,
                confirmPassword: form.passwordConfirmUser
            };

            const result = await changePasswordUser(payload, token);

            if (result.success) {
                setMessageUpdateUser(true);
            } else {
                setError(result.message);
            }

        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => {
        if (!messageUpdateUser) return;

        const timer = setTimeout(() => {
            navigate("/dashboard/profile");
        }, 3000);

        return () => clearTimeout(timer);
    }, [messageUpdateUser, navigate]);

    return (
        <>
            <Header text="Modifier mon mot de passe" style={"headerContainer"}>

                <Link className="backToHome" to="/dashboard/profile"><span className="arrow"></span></Link>

            </Header>

            <main className="pizzaDetailPage">

                <div className="pizzaDetailContainer">

                    {messageUpdateUser ? (
                        <UserMessageUpdate message="✅ Votre mot de passe a été mis à jour avec succès ! ✅" />
                    ) : (
                        <form className="formUserUpdatePassword" onSubmit={handleSubmit}>
                            
                            <div className="pizzaDetailList">
                                
                                <label className="pizzaDetailLabel" htmlFor="currentPasswordUser">Mot de passe actuel :</label>
                                <input className="pizzaDetailValue" type="password" id='currentPasswordUser' name='currentPasswordUser' maxLength="50" autoComplete="current-password" placeholder="Votre mot de passe actuel" value={form.currentPasswordUser} onChange={handleChange} required/>
                                
                                <label className="pizzaDetailLabel" htmlFor="passwordUser">Nouveau mot de passe :</label>
                                <input className="pizzaDetailValue" type="password" id='passwordUser' name='passwordUser' maxLength="50" autoComplete="new-password" placeholder="Votre nouveau mot de passe" value={form.passwordUser} onChange={handleChange} required/>
                                
                                <label className="pizzaDetailLabel" htmlFor='passwordConfirmUser'>Confirmation du nouveau mot de passe :</label>
                                <input className="pizzaDetailValue" type="password" id='passwordConfirmUser' name='passwordConfirmUser' maxLength="50" autoComplete="new-password" placeholder="Confirmation du nouveau mot de passe" value={form.passwordConfirmUser} onChange={handleChange} required/>
                                
                            </div>
                            
                            <div> {error && <p className="errorMessage">{error}</p>} </div> 
                            
                            <div className="pizzaDetailButtonContainer"> 
                                
                                <button className="pizzaUpdateProfileButton" type="submit">Modifier mon mot de passe</button> 
                                
                            </div> 

                        </form>
                    )}

                </div>

            </main>

            <Footer />
        </>
    );
}

export default UserUpdatePasswordPage;
