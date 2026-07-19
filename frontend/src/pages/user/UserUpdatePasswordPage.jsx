import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import ServiceUpdatePassword from '@/features/user/ServiceUpdatePassword';

function UserUpdatePasswordPage() {

    return (
        <>
            <Header 
                text="Modifier mon mot de passe"
                titleLink={"Retour à votre profile"}
                to={"/dashboard/profile"}
            />

            <main className="pizzaDetailPage">

                <div className="pizzaDetailContainer">

                    <ServiceUpdatePassword />

                </div>

            </main>

            <Footer />
        </>
    );
}

export default UserUpdatePasswordPage;
