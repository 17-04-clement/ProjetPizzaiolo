import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import ServiceLogin from '@/features/user/ServiceLogin';

function UserLoginPage() {

    return (
        <>
            <Header 
                text="Connexion"
                titleLink={"Retour à l'accueil"}
                to={"/"}
            />

            <main>

                <ServiceLogin />

            </main>

            <Footer/>
        </>
    );
}

export default UserLoginPage;
