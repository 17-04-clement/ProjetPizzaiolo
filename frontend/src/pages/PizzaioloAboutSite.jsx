import Header from '@/components/layouts/Header'
import Footer from '@/components/layouts/Footer';

function PizzaioloAboutSite() {
    
    return (
        <>
            <Header 
                text={"À propos du site Pizzaiolo !"}
                titleLink={"Retour à l'acceuil"}
                to={"/"}
            />

            <main>

                <div className="about-container">

                    <h2>🍕 Projet Pizzaiolo - Fullstack Web App 🍕</h2>
                    
                    <p className="about-text">
                        Ce projet est une application web permettant de consulter, rechercher et gérer des pizzas.
                        Le projet combine un frontend en React (avec Vite) et un backend en en C# (avec ASP.NET Core Web API).
                    </p>

                    <div className="collection-about-container">

                        <p className="collection-about-text">Le site Pizzaiolo permet de :</p>
                    
                        <ul className="collection-about">
                            <li>👀 Consulter une liste de pizzas</li>
                            <li>🔍 Rechercher et filtrer des pizzas</li>
                            <li>📄 Voir le détail d’une pizza</li>
                            <li>➕ Ajouter / modifier / supprimer des pizzas pour l'admin seulement</li>
                            <li>👦 Se créer un compte et consulter la liste des pizzas</li>
                            <li>❤️ Système de favoris </li>
                            <li>🍕 Créer ces propres pizzas...</li>
                        </ul>

                    </div>

                    <p>🍕 Et bon appétit ! 🍽️ avec des bonnes pizzas ! ^^ ! 🍕</p>

                    <p>&copy; 2026 Projet Pizzaiolo. Tous droits réservés. Auteur : Magniez Clément</p>

                </div>

            </main>

            <Footer />
        </>
    );
}

export default PizzaioloAboutSite;
