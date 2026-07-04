import { Link } from 'react-router-dom';

import Footer from '@/components/layouts/Footer';
import Header from '@/components/layouts/Header';
import PizzaLoadingOrError from '@/components/ui/PizzaLoadingOrError';

import { useAuth } from '@/hooks/useAuth';
import { formatBirthDate, formatGenderFR } from '@/utils/helpers';

function UserAdminSearchPage(){

    const { users, error, loading } = useAuth();

    if (loading) {
        return <PizzaLoadingOrError textHeader={"Chargement des pizzas"} textP={"Veuillez patientez pendant le chargement des pizzas..."}/>
    }

    if (error) {
        return <PizzaLoadingOrError textHeader={"Erreur du serveur"} textP={"Erreur : " + error}/>
    }

    return (
        <>
            <Header text="Recherche des utilisateur" style={"headerContainer"}>

                <Link title="Retour à votre tableau de bord" className="backToHome" to="/dashboard"><span className="arrow"></span></Link>

            </Header>

            <main className="pizzaSearchPage">

                <div className="pizzaSearchTableContainer">

                    <table className="pizzaSearchTable">
                        <thead className="pizzaSearchTableHeader">
                            <tr>
                                <th className="pizzaSearchTableHeaderCell">Nom</th>
                                <th className="pizzaSearchTableHeaderCell">Prénom</th>
                                <th className="pizzaSearchTableHeaderCell">Pseudo</th>
                                <th className="pizzaSearchTableHeaderCell">Email</th>
                                <th className="pizzaSearchTableHeaderCell">Date de naissance</th>
                                <th className="pizzaSearchTableHeaderCell">Genre</th>
                                <th className="pizzaSearchTableHeaderCell">Téléphone</th>
                                <th className="pizzaSearchTableHeaderCell">Code Postal</th>
                                <th className="pizzaSearchTableHeaderCell">Role</th>
                            </tr>
                        </thead>

                        <tbody className="pizzaSearchTableBody">
                            {users.map((user) => (
                                <tr className="pizzaSearchTableBodyRow" key={user.id}>
                                    <td className="pizzaSearchTableBodyCell">{user.lastName}</td>
                                    <td className="pizzaSearchTableBodyCell">{user.firstName}</td>
                                    <td className="pizzaSearchTableBodyCell">{user.userName}</td>
                                    <td className="pizzaSearchTableBodyCell">{user.email}</td>
                                    <td className="pizzaSearchTableBodyCell">{formatBirthDate(user.birthDate)}</td>
                                    <td className="pizzaSearchTableBodyCell">{formatGenderFR(user.gender)}</td>
                                    <td className="pizzaSearchTableBodyCell">{user.phoneNumber}</td>
                                    <td className="pizzaSearchTableBodyCell">{user.postalCode}</td>
                                    <td className="pizzaSearchTableBodyCell">{user.role}</td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                    
                </div>

            </main>

            <Footer />
        </>
    );
}

export default UserAdminSearchPage;
