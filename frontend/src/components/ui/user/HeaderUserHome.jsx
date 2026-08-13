import { useNavigate } from 'react-router-dom';

import { getInitiales } from '@/utils/helpers';

function HeaderUserHome({user, isOpen, setIsOpen, onClickDelete}) {

    const navigate = useNavigate();
    
    return (
        <>
            <div className="buttonsHeader">
                                            
                <button
                    className="profileHomeButton"
                    onClick={() => setIsOpen(prev => !prev)}
                >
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
                                onClick={() => navigate("/dashboard/pizzas/manage")}
                            >
                                Gérer les pizzas
                            </button>
                        )}

                        <button
                            className="buttonMenuProfile"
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
