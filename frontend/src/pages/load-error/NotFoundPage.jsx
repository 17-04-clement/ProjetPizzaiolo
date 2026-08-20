import Footer from '@/components/layouts/Footer';
import Header from '@/components/layouts/Header';

function NotFoundPage() {

    return (
        <>
            <Header 
                text="Recherche de pizzas"
                titleLink={"Retour à l'accueil"}
                to={"/"}
            />
                
            <main>

                <span className="text-information">

                    <h1>🍕 404 - Cette route du site du Pizzaiolo n'existe pas ! 🍕</h1>

                    <p> On a fouillé dans le four, mais cette page est introuvable. Peut-être qu'elle existera un jour... </p>

                </span>
            
            </main>

            <Footer />
        </>
    );
}

export default NotFoundPage;
