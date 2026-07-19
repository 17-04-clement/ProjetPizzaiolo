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
        return null;
    }

    return (
        <>
            <Header 
                text="Bienvenue" 
                hidden={false} >

                <div className="buttonsHeader">
                    
                    <button className="profileHomeButton" onClick={() => setIsOpen(!isOpen)}>
                        {getInitiales(user.firstName, user.lastName)}
                    </button>

                    {isOpen && (
                        <div className="isOpenDivProfile">

                            <button
                                className="buttonMenuProfile"
                                onClick={() => navigate("/dashboard/profile")}
                            >
                                Accéder à mes informations
                            </button>

                            {user.role === "Admin" && (
                                <button
                                    className="buttonMenuProfile"
                                    onClick={() => navigate("/dashboard/users")}
                                >
                                    Voir la liste des utilisateurs inscrit
                                </button>
                            )}

                            {user.role === "Admin" && (
                                    <button
                                    className="buttonMenuProfile"
                                    onClick={() => navigate("/dashboard/pizzas")}
                                >
                                    Gérer les pizzas
                                </button>
                            )}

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
                        : `Bienvenue Pizzaiolo ${user.userName}`
                    }

                </h1>
                
            </main>

            <Footer />
        </>
    );
}

export default UserHomePage;
