import { Link } from 'react-router-dom';

function NavBarUserHome() {

    return (
        <>
            <div className="buttons-nav-container">

                <nav>
                    
                    <ul className="list-links">

                        <li className="list-element">
                            <Link title="Voir les pizzas !" className="link" to="/dashboard/pizzas">🍕 Voir les pizzas 🍕</Link>
                        </li>
                        
                        <li className="list-element">
                            <Link title="Voir mes pizzas créées" className="link" to="/dashboard/pizzas/custom">📝 Voir et gérer mes pizzas créées 📝</Link>
                        </li>

                        <li className="list-element">
                            <Link title="Voir mes pizzas favorites" className="link" to="/dashboard/pizzas/favorites">⭐ Voir et gérer mes pizzas favorites ⭐</Link>
                        </li>

                    </ul>

                </nav>

            </div>
        </>
    );    
}

export default NavBarUserHome;
