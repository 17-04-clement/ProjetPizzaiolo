import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Footer from '@/components/layouts/Footer';
import Header from '@/components/layouts/Header';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';

import { useAuth } from '@/hooks/useAuth';
import { getInitiales } from '@/utils/helpers';
import { getPizzaOfTheDay } from '@/api/PizzaApi';

function UserHomePage() {

    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const [pizzaDuJour, setPizzaDuJour] = useState(null);
    const [pizzaError, setPizzaError] = useState(null);
    const [pizzaLoading, setPizzaLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const loadPizzaDay = async () => {
            try {
                const pizza = await getPizzaOfTheDay();
                setPizzaDuJour(pizza);
                setPizzaError(null);
            } catch (error) {
                setPizzaError(error.message || 'Impossible de charger la pizza du jour.');
            } finally {
                setPizzaLoading(false);
            }
        };

        loadPizzaDay();
    }, []);

    function handleDeconnexion() {
        logout();
        navigate("/");
    }

    if (pizzaLoading) {
        return (
            <LoadingOrErrorPage
                textHeader="Chargement..."
                textP="Chargement de la pizza du jour..."
            />
        );
    }

    if (!user) {
        return null;
    }

    if (pizzaError) {
        return (
            <LoadingOrErrorPage
                textHeader="Erreur"
                textP={pizzaError}
            />
        );
    }

    if (!pizzaDuJour) {
        return (
            <LoadingOrErrorPage
                textHeader="Pas de pizza"
                textP="Aucune pizza du jour disponible."
            />
        );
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
                                    Gérer les utilisateurs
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

                <div>
                    
                    <h1 className="profileH1">

                        {user.role === "Admin"
                            ? `Bienvenue Admin Pizzaiolo ${user.userName}`
                            : `Bienvenue Pizzaiolo ${user.userName}`
                        }

                    </h1>

                </div>
                
                <div className="dashboardUserGrid">
                    
                    <div className="PizzaToday">

                        <p className="pizzaDetailLabel"> La Pizza du jour : </p>

                        <p className="pizzaDetailValue"> La {pizzaDuJour.name} </p>

                        <p className="pizzaDetailValue"> {pizzaDuJour.description} </p>

                        <p className="pizzaDetailValue"> <img className="pizzaDetailImage" src={pizzaDuJour.imageURL} alt={pizzaDuJour.name} /> </p>

                    </div>

                    <div className="PizzaUserCreated">

                        <p className="pizzaDetailLabel"> Vos pizzas créée : </p>

                        <p> Vous n'avez aucune pizza créée de votre part pour l'instant... (en développement...) </p>
                        

                    </div>

                    <div className="PizzaUserFavorite">

                        <p className="pizzaDetailLabel"> Vos pizzas favoris : </p>

                        <p> Vous n'avez aucune pizza favorite pour l'instant... (en développement...) </p>

                    </div>

                </div>
                
                
            </main>

            <Footer />
        </>
    );
}

export default UserHomePage;
