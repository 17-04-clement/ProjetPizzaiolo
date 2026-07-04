import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Footer from '@/components/layouts/Footer';
import Header from '@/components/layouts/Header';

import { useAuth } from '@/hooks/useAuth';
import { getInitiales } from '@/utils/helpers';

function UserHomePage() {

    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const [isOpen, setIsOpen] = useState(false);

    function handleDeconnexion() {
        logout();
        navigate("/");
    }

    if (!user) {
        return null; // ou loader
    }

    return (
        <>
            <Header text="Bienvenue" style={"headerContainerButtons"}>

                <div>
                    <button className="profileHomeButton" onClick={() => setIsOpen(!isOpen)}>
                        {getInitiales(user.firstName, user.lastName)}
                    </button>

                    {isOpen && (
                        <div className="isOpenDivProfile">

                            {user.role === "Admin" && (
                                <button
                                    className="buttonMenuProfile"
                                    onClick={() => navigate("/dashboard/users")}
                                >
                                    Voir la liste des utilisateurs inscrit
                                </button>
                            )}

                            <button
                                className="buttonMenuProfile"
                                onClick={() => navigate("/dashboard/profile")}
                            >
                                Accéder à mes informations
                            </button>

                            <button
                                className="buttonMenuProfile"
                                onClick={handleDeconnexion}
                            >
                                Déconnexion
                            </button>

                        </div>
                    )}
                </div>

            </Header>

            <main onMouseDown={() => setIsOpen(false)}>
                <h1 className="profileH1">
                    {user.role === "Admin"
                        ? `Bienvenue Admin Pizzaiolo ${user.userName}`
                        : `Bienvenue Pizzaiolo ${user.userName}`}
                </h1>
            </main>

            <Footer />
        </>
    );
}

export default UserHomePage;
