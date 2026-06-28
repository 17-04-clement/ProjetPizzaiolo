import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"

import Footer from "../components/Footer"
import Header from "../components/Header"

import { getInitiales } from "../utils/helpers"
import { getUserCurent } from "../api/UserApi";

function PizzaHomeUserPage() {

    const navigate = useNavigate();

    const [isOpen, setIsOpen] = useState(false);

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    useEffect(() => {

        const token = localStorage.getItem("token");
        const savedUser = localStorage.getItem("user");

        if (!token) {
            navigate("/");
            return;
        }

        if (!savedUser) {
            return;
        }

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

    }, [navigate]);

    function handleDeconnexion() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    }

    return (
        <>
            <Header text="Bienvenue" style={"headerContainerButtons"}>

                <div>
                    <button className="profileHomeButton" onClick={() => setIsOpen(!isOpen)}>
                        {user && getInitiales(user.firstName, user.lastName)}
                    </button>

                    {isOpen && (
                        <div className="isOpenDivProfile">

                            {user.role === "Admin" && (
                                <button className="buttonMenuProfile" onClick={() => navigate("/dashboard/users")}>
                                    Voir la liste des utilisateurs inscrit
                                </button>
                            )}

                            <button className="buttonMenuProfile" onClick={() => navigate("/dashboard/profile")}>
                                Accèder à mes informations
                            </button>

                            <button className="buttonMenuProfile" onClick={handleDeconnexion}>
                                Déconnexion
                            </button>

                        </div>
                    )}
                </div>

            </Header>

            <main onMouseDown={() => setIsOpen(false)}>
                
                <h1 className="profileH1">{user.role === "Admin" ? `Bienvenue Admin Pizzaiolo ${user.userName}` : `Bienvenue Pizzaiolo ${user.userName}`}</h1>

            </main>

            <Footer />
        </>
    );
}

export default PizzaHomeUserPage