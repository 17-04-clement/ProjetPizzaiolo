import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import ServiceUpdateInformations from '@/features/user/ServiceUpdateInformations';

function UserUpdateInformationsPage() {

    return (
        <>
            <Header 
                text="Mettre à jour mes informations"
                titleLink={"Retour à votre profile"} 
                to={"/dashboard/profile"}
            />

            <main className="pizzaDetailPage">

                <div className="pizzaDetailContainer">

                    <ServiceUpdateInformations />

                </div>

            </main>

            <Footer />
        </>
    );
}

export default UserUpdateInformationsPage;
