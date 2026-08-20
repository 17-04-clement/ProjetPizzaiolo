import Footer from '@/components/layouts/Footer';
import Header from '@/components/layouts/Header';

import ServiceAdminSearchUser from '@/features/user/ServiceAdminSearchUser';

function UserAdminSearchPage() {

    return (
        <>
            <Header 
                text="Recherche des utilisateur"
                titleLink={"Retour à votre tableau de bord"}
                to={"/dashboard"}
            />

            <main className="collection-page">

                <ServiceAdminSearchUser />

            </main>

            <Footer />
        </>
    );
}

export default UserAdminSearchPage;
