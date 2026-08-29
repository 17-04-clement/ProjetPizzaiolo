import { useNavigate } from 'react-router-dom';

import { getInitiales } from '@/utils/helpers';

function HeaderUserHome({user, isOpen, setIsOpen, onClickDelete}) {

    const navigate = useNavigate();
    
    return (
        <>
            <div className="account-actions">
                                            
                <button
                    className="profile-button"
                    onClick={() => setIsOpen(prev => !prev)}
                >
                    {getInitiales(user.firstName, user.lastName)}
                </button>

                {isOpen && (
                    <div className="profile-menu--open">

                        <button
                            className="menu-button"
                            onClick={() => navigate("/dashboard/profile")}
                        >
                            Accéder à mes informations
                        </button>

                        {user.role === "Admin" && (
                            <button
                                className="menu-button"
                                onClick={() => navigate("/dashboard/users")}
                            >
                                Gérer les utilisateurs
                            </button>
                        )}

                        {user.role === "Admin" && (
                            <button
                                className="menu-button"
                                onClick={() => navigate("/dashboard/users/custom-pizzas")}
                            >
                                Voir les pizzas des utilisateurs
                            </button>
                        )}

                        {user.role === "Admin" && (
                            <button
                                className="menu-button"
                                onClick={() => navigate("/dashboard/pizzas/manage")}
                            >
                                Gérer les pizzas
                            </button>
                        )}

                        <button
                            className="menu-button"
                            onClick={onClickDelete}
                        >
                            Déconnexion
                        </button>

                    </div>
                )}

            </div>
        </>
    );
}

export default HeaderUserHome;
