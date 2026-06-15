import { useState } from "react";
import { useNavigate } from "react-router-dom"

import Footer from "../components/Footer"
import Header from "../components/Header"

import { getInitiales, getUserCurent } from "../utils/helpers"

function PizzaHomeUserPage(){

    const [isOpen, setIsOpen] = useState(false);

    const navigate = useNavigate();
    const userData = getUserCurent();

    function handleDeconnexion(){
        localStorage.removeItem("userCurent");
        navigate("/")
    }

    return (
        <>
            <Header text="Bienvenue" style={"headerContainerButtons"}>

                <div>

                    <button className="profileHomeButton" onClick={() => setIsOpen(!isOpen)} > {getInitiales(userData.firstNameUser, userData.lastNameUser)}</button>

                    {isOpen && (
                        <div className="isOpenDivProfile">

                            <button className="buttonMenuProfile" onClick={() => navigate("/dashboard/profile")}>Accèder à mes informations</button>

                            <button className="buttonMenuProfile" onClick={handleDeconnexion}>Déconnexion</button>

                        </div>
                    )}

                </div>

            </Header>

            <main onMouseDown={() => setIsOpen(false)}>

                <h1 className="profileH1"> Bienvenue Pizzaiolo {userData.pseudoUser} !!!</h1>

            </main>

            <Footer/>
        </>
    )
}

export default PizzaHomeUserPage