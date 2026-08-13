import { Link } from 'react-router-dom';

function NavBarUserHome() {

    return (
        <>
            <div className="navLinksUserHomeContainer">

                    <nav>
                        
                        <ul className="navLinksUserHome">

                            <li className="navListUserHome">
                                <Link title="Voir les pizzas !" className="navLinkUserHome" to="/dashboard/pizzas">🍕 Voir les pizzas 🍕</Link>
                            </li>
                            
                            <li className="navListUserHome">
                                <Link title="Voir mes pizzas créées" className="navLinkUserHome" to="/dashboard/pizzas/created">📝 Gérer mes pizzas créées 📝</Link>
                            </li>

                            <li className="navListUserHome">
                                <Link title="Voir mes pizzas favorites" className="navLinkUserHome" to="/dashboard/pizzas/favorites">⭐ Gérer mes pizzas favorites ⭐</Link>
                            </li>

                        </ul>

                    </nav>

                </div>
        </>
    );    
}

export default NavBarUserHome;
