import { Link } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import UserDetails from '@/components/ui/user/UserDetails';

import { useAuth } from '@/hooks/useAuth';

function UserDetailsPage() {

    const { user } = useAuth();

    if (!user) {
        return null;
    }

    return (
        <>
            <Header 
                text={"Mon Profile"}
                titleLink={"Retour à votre tableau de bord"}
                to={"/dashboard"}
            />

            <main className="pizzaDetailPage">

                <UserDetails user={user} />

                <div className="pizzaDetailButtonContainer">

                    <Link className="pizzaUpdateProfileButton" to="/dashboard/profile/update">Mettre à jour mes informations</Link>

                    <Link className="pizzaUpdateProfileButton" to="/dashboard/profile/update-password">Modifier mon mot de passe</Link>

                </div>
            
            </main>

            <Footer />
        </>
    );
}

export default UserDetailsPage;
