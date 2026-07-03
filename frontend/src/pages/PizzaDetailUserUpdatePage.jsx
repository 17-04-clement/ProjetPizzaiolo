import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"

import Header from "../components/Header"
import Footer from "../components/Footer"
import UserMessageUpdate from "../components/UserMessageUpdate"

import { getUserCurent, updateUser } from "../api/UserApi";
import { capitalizeFirstLetter, formatBirthDateForInput, formatPhoneNumberInput } from "../utils/helpers";

function PizzaDetailUserUpdatePage(){

    const navigate = useNavigate()

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [messageUpdateUser, setMessageUpdateUser] = useState(false);

    useEffect(() => {

        const token = localStorage.getItem("token");
        const savedUser = localStorage.getItem("user");

        let parsedUser;

        try {
            parsedUser = JSON.parse(savedUser);
        } catch (e) {
            console.error(e);
            return;
        }

        async function loadUser() {
            try {
                const freshUser = await getUserCurent(parsedUser.id, token);
                setUser(freshUser);
            } catch (e) {
                console.error(e);
            }
        }

        loadUser();

    }, []);

    useEffect(() => {
        if (!messageUpdateUser) return;

        const timer = setTimeout(() => {
            navigate("/dashboard/profile");
        }, 3000);

        return () => clearTimeout(timer);
    }, [messageUpdateUser, navigate]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const updatedUser = {
                lastName: capitalizeFirstLetter(user.lastName),
                firstName: capitalizeFirstLetter(user.firstName),
                userName: capitalizeFirstLetter(user.userName),
                birthDate: formatBirthDateForInput(user.birthDate),
                email: user.email,
                gender: user.gender,
                phoneNumber: `+33${formatPhoneNumberInput(user.phoneNumber)}`,
                postalCode: user.postalCode
            };

            await updateUser(user.id, updatedUser, localStorage.getItem("token"));

            setMessageUpdateUser(true);

        } catch (e) {
            console.error(e);
        }
    };

    return (
        <>
            <Header text={"Mettre à jour mes informations"} style={"headerContainer"}>

                <Link title="Retour à votre tableau de bord" className="backToHome" to="/dashboard/profile"><span className="arrow"></span></Link>

            </Header>

            <main className="pizzaDetailPage">
            
                <div className="pizzaDetailContainer">

                    {messageUpdateUser ? ( <UserMessageUpdate message="✅ Vos informations de pizzaiolo ont été mises à jour avec succès. ✅" /> 
                    ) : (
                        <form onSubmit={handleSubmit} className="formUserUpdateProfile">
                            <div className="pizzaDetailList">

                                <label className="pizzaDetailLabel" htmlFor="lastNameUser">Nom :</label>
                                <input className="pizzaDetailValue" type="text" id='lastNameUser' name='lastNameUser' maxLength="30" placeholder="Votre nom" value={user?.lastName || ""} onChange={(e) => setUser({...user, lastName: e.target.value})} required/>

                                <label className="pizzaDetailLabel" htmlFor="firstNameUser">Prénom :</label>
                                <input className="pizzaDetailValue" type="text" id='firstNameUser' name='firstNameUser' maxLength="30" placeholder="Votre prénom" value={user?.firstName || ""} onChange={(e) => setUser({...user, firstName: e.target.value})} required/>

                                <label className="pizzaDetailLabel" htmlFor="pseudoUser">Pseudo :</label>
                                <input className="pizzaDetailValue" type="text" id='pseudoUser' name='pseudoUser' maxLength="30" placeholder="Votre pseudo" value={user?.userName || ""} onChange={(e) => setUser({...user, userName: e.target.value})} required/>

                                <label className="pizzaDetailLabel" htmlFor="emailUser">Email :</label>
                                <input className="pizzaDetailValue" type="email" id='emailUser' name='emailUser' maxLength="75" autoComplete="email" placeholder="Votre email" value={user?.email || ""} onChange={(e) => setUser({...user, email: e.target.value})} required/>

                                <label className="pizzaDetailLabel" htmlFor='birthdayUser'>Date de naissance :</label>
                                <input className="pizzaDetailValue dateInput" type="date" id="birthdayUser" name="birthdayUser" value={formatBirthDateForInput(user?.birthDate) || ""} onChange={(e) => setUser({...user, birthDate: e.target.value})} required/>


                                <label className="pizzaDetailLabel" htmlFor="genderUser">Sexe :</label>
                                <select className="pizzaDetailValue" id="genderUser" name="genderUser" value={user?.gender || ""} onChange={(e) => setUser({...user, gender: e.target.value})} required>
                                    <option value="">Sélectionnez...</option>
                                    <option value="Male">Homme</option>
                                    <option value="Female">Femme</option>
                                    <option value="Other">Autre</option>
                                    <option value="Unknown">Inconnu</option>
                                </select>

                                <label className="pizzaDetailLabel" htmlFor="phoneUser">Téléphone (+33) :</label>
                                <input className="pizzaDetailValue" type="tel" id='phoneUser' name='phoneUser' maxLength="9" placeholder="123456789" pattern="[0-9]{9}" inputMode="numeric" value={formatPhoneNumberInput(user?.phoneNumber) || ""} onChange={(e) => setUser({...user, phoneNumber: e.target.value})} required/>

                                <label className="pizzaDetailLabel" htmlFor="postalCodeUser">Code Postal :</label>
                                <input className="pizzaDetailValue" type="text" id='postalCodeUser' name='postalCodeUser' maxLength="5" placeholder="00000" pattern="[0-9]{5}" inputMode="numeric" value={user?.postalCode || ""} onChange={(e) => setUser({...user, postalCode: e.target.value})} required/>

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
    )
}

export default PizzaDetailUserUpdatePage