import { Link } from "react-router-dom"
import { useEffect, useState } from "react";

import { formatBirthDate, formatGenderFR } from "../utils/helpers";
import { getUsers } from "../api/UserApi";

import Footer from "../components/Footer"
import Header from "../components/Header"
import PizzaLoadingOrError from "../components/PizzaLoadingOrError";

function PizzaSearchUserPage(){

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const token_userAdmin = localStorage.getItem("token");
        
        async function loadPizzas() {
            try {
                const data = await getUsers(token_userAdmin);
                setUsers(data);
            }
            catch (err) {
                let message;
                console.log(err);

                switch (err.message) {
                    case "Failed to fetch":
                        message = "Impossible de se connecter au serveur.";
                        break;

                    case "SERVER_ERROR":
                        message = "Le serveur a rencontré un problème.";
                        break;

                    default:
                        message = "Une erreur inattendue est survenue.";
                }

                setError(message);
            }
            finally {
                setLoading(false);
            }
        }
        loadPizzas();
    }, []);

    if (loading) {
        return <PizzaLoadingOrError textHeader={"Chargement des pizzas"} textP={"Veuillez patientez pendant le chargement des pizzas..."}/>
    }

    if (error) {
        return <PizzaLoadingOrError textHeader={"Erreur du serveur"} textP={"Erreur : " + error}/>
    }

    return <>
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

}

export default PizzaSearchUserPage