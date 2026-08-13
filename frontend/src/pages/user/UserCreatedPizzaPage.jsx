import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

function UserCreatedPizzaPage() {

    return (
        <>
            <Header 
                text="Mes pizzas créées"
                titleLink={"Retour à votre tableau de bord"}
                to={"/dashboard"}
            />

            <main>

                <p> Vous n'avez aucune pizza créée pour l'instant... (en développement...) </p>

            </main>

            <Footer />
        </>
    );
}

export default UserCreatedPizzaPage;
