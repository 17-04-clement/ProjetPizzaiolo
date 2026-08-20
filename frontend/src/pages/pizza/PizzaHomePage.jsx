import { Link } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import { useAuth } from '@/hooks/useAuth';

function PizzaHomePage() {

    const { user } = useAuth();

    return (
        <>
            <Header 
                text="Accueil"
                titleLink={"Page à propos..."}
                hidden={true}
                to={"/about"}
                isHomePage={true} >

                <div className="account-actions">

                    {!user ? (
                        <>
                            <Link title="Bouton de connexion" className="auth-buttons" to="/connexion"> Connexion </Link>
                            <Link title="Bouton d'inscription" className="auth-buttons" to="/inscription"> Inscription </Link>
                        </>
                    ) : (
                        <>
                            <Link title="Accéder à mon espace" className="auth-buttons" to="/dashboard"> Mon espace </Link>
                            <Link title="Bouton d'inscription" className="auth-buttons" to="/inscription"> Inscription </Link>
                        </>
                        
                    )}

                </div>

            </Header>

            <main>

                <h1>Bienvenue sur le site du Pizzaiolo !</h1>

                <Link title="Voir les pizzas !" className="start-pizza-button" to="/pizzas">🍕 Voir les pizzas maintenant ! 🍕</Link>

            </main>
                
            <Footer />
        </>
    );
}

export default PizzaHomePage;
