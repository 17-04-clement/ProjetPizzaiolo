import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import UserMessageUpdate from '@/components/ui/UserMessageUpdate';

import { useAuth } from '@/hooks/useAuth';
import { capitalizeFirstLetter, formatBirthDateForInput, formatPhoneNumberInput } from '@/utils/helpers';

function UserUpdateInformationsPage() {

    const navigate = useNavigate();
    const { user, updateUserProfile } = useAuth();

    const [messageUpdateUser, setMessageUpdateUser] = useState(false);
    const [form, setForm] = useState(null);

    const buildFormState = (currentUser) => ({
        lastName: currentUser?.lastName || "",
        firstName: currentUser?.firstName || "",
        userName: currentUser?.userName || "",
        email: currentUser?.email || "",
        birthDate: currentUser?.birthDate || "",
        gender: currentUser?.gender || "",
        phoneNumber: currentUser?.phoneNumber || "",
        postalCode: currentUser?.postalCode || ""
    });

    const formValues = form ?? (user ? buildFormState(user) : null);

    useEffect(() => {
        if (!messageUpdateUser) return;

        const timer = setTimeout(() => {
            navigate("/dashboard/profile");
        }, 3000);

        return () => clearTimeout(timer);
    }, [messageUpdateUser, navigate]);

    if (!formValues || !user) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...(prev ?? buildFormState(user)),
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const updatedUser = {
                lastName: capitalizeFirstLetter(formValues.lastName),
                firstName: capitalizeFirstLetter(formValues.firstName),
                userName: capitalizeFirstLetter(formValues.userName),
                birthDate: formatBirthDateForInput(formValues.birthDate),
                email: formValues.email,
                gender: formValues.gender,
                phoneNumber: `+33${formatPhoneNumberInput(formValues.phoneNumber)}`,
                postalCode: formValues.postalCode
            };

            await updateUserProfile(updatedUser);

            setMessageUpdateUser(true);

        } catch (e) {
            console.error(e);
        }
    };

    return (
        <>
            <Header text="Mettre à jour mes informations" style={"headerContainer"}>

                <Link className="backToHome" to="/dashboard/profile"><span className="arrow"></span></Link>

            </Header>

            <main className="pizzaDetailPage">

                <div className="pizzaDetailContainer">

                    {messageUpdateUser ? (
                        <UserMessageUpdate message="✅ La mise à jour de vos informations a réussie ! ✅" />
                    ) : (
                        <form onSubmit={handleSubmit} className="formUserUpdateProfile">
                            
                            <div className="pizzaDetailList">
                                
                                <label className="pizzaDetailLabel" htmlFor="lastName">Nom :</label>
                                <input className="pizzaDetailValue" type="text" id='lastName' name='lastName' maxLength="30" placeholder="Votre nom" value={formValues.lastName} onChange={handleChange} required/>
                                
                                <label className="pizzaDetailLabel" htmlFor="firstName">Prénom :</label>
                                <input className="pizzaDetailValue" type="text" id='firstName' name='firstName' maxLength="30" placeholder="Votre prénom" value={formValues.firstName} onChange={handleChange} required/>
                                
                                <label className="pizzaDetailLabel" htmlFor="userName">Pseudo :</label>
                                <input className="pizzaDetailValue" type="text" id='userName' name='userName' maxLength="30" autoComplete="username" placeholder="Votre pseudo" value={formValues.userName} onChange={handleChange} required/>
                                
                                <label className="pizzaDetailLabel" htmlFor="email">Email :</label>
                                <input className="pizzaDetailValue" type="email" id='email' name='email' maxLength="75" autoComplete="email" placeholder="Votre email" value={formValues.email} onChange={handleChange} required/>
                                
                                <label className="pizzaDetailLabel" htmlFor='birthDate'>Date de naissance :</label>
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
                                <input className="pizzaDetailValue" type="tel" id='phoneNumber' name='phoneNumber' maxLength="9" placeholder="123456789" pattern="[0-9]{9}" inputMode="numeric" value={formatPhoneNumberInput(formValues.phoneNumber) || ""} onChange={handleChange} required/>
                                
                                <label className="pizzaDetailLabel" htmlFor="postalCode">Code Postal :</label>
                                <input className="pizzaDetailValue" type="text" id='postalCode' name='postalCode' maxLength="5" placeholder="00000" pattern="[0-9]{5}" inputMode="numeric" value={formValues.postalCode} onChange={handleChange} required/>
                                
                            </div>
                            
                            <div className="pizzaDetailButtonContainer">
                                
                                <button className="pizzaUpdateProfileButton" type="submit">Sauvegarder mes informations</button>
                                
                            </div>
                        
                        </form>
                    )}

                </div>

            </main>

            <Footer />
        </>
    );
}

export default UserUpdateInformationsPage;
