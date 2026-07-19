import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import ServiceSignUp from '@/features/user/ServiceSignUp';

function UserSignUpPage() {

    return (
        <>
            <Header 
                text="Inscription"
                titleLink={"Retour à l'accueil"}
                to={"/"}
            />

            <main>

                <ServiceSignUp />
                
            </main>

            <Footer/>
        </>
    );
}

export default UserSignUpPage;
