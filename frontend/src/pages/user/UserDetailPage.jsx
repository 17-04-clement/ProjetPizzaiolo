import { Link } from 'react-router-dom';

import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';

import { useAuth } from '@/hooks/useAuth';
import { formatBirthDate, formatGenderFR } from '@/utils/helpers';

function UserDetailPage(){

    const { user } = useAuth();

    if (!user) {
        return null;
    }

    return (
        <>
            <Header text={"Mon Profile"} style={"headerContainer"}>

                <Link title="Retour à votre tableau de bord" className="backToHome" to="/dashboard"><span className="arrow"></span></Link>

            </Header>

            <main className="pizzaDetailPage">

                <div className="pizzaDetailContainer">

                    <dl className="pizzaDetailList">

                        <dt className="pizzaDetailLabel">Nom :</dt>
                        <dd className="pizzaDetailValue">{user.lastName || "-"}</dd>

                        <dt className="pizzaDetailLabel">Prénom :</dt>
                        <dd className="pizzaDetailValue">{user.firstName || "-"}</dd>

                        <dt className="pizzaDetailLabel">Pseudo :</dt>
                        <dd className="pizzaDetailValue">{user.userName || "-"}</dd>

                        <dt className="pizzaDetailLabel">Email :</dt>
                        <dd className="pizzaDetailValue">{user.email || "-"}</dd>

                        <dt className="pizzaDetailLabel">Date de naissance :</dt>
                        <dd className="pizzaDetailValue">{formatBirthDate(user.birthDate) || "-"}</dd>

                        <dt className="pizzaDetailLabel">Sexe :</dt>
                        <dd className="pizzaDetailValue">{formatGenderFR(user.gender) || "-"}</dd>

                        <dt className="pizzaDetailLabel">Téléphone :</dt>
                        <dd className="pizzaDetailValue">{user.phoneNumber || "-"}</dd>

                        <dt className="pizzaDetailLabel">Code postale :</dt>
                        <dd className="pizzaDetailValue">{user.postalCode || "-"}</dd>

                    </dl>

                </div>

                <div className="pizzaDetailButtonContainer">

                    <Link className="pizzaUpdateProfileButton" to="/dashboard/profile/update">Mettre à jour mes informations</Link>

                    <Link className="pizzaUpdateProfileButton" to="/dashboard/profile/update-password">Modifier mon mot de passe</Link>

                </div>
            
            </main>

            <Footer />
        </>
    );
}

export default UserDetailPage;
