import { Link } from "react-router-dom"

import Header from "../components/Header"
import Footer from "../components/Footer"

import { getUserCurent, birthdayFormatting } from "../utils/helpers";

function PizzaDetailUserPage(){

    const user = getUserCurent();

    return (
        <>
            <Header text={"Mon Profile"} style={"headerContainer"}>

                <Link title="Retour à votre tableau de bord" className="backToHome" to="/dashboard"><span className="arrow"></span></Link>

            </Header>

            <main className="pizzaDetailPage">

                <div className="pizzaDetailContainer">

                    <dl className="pizzaDetailList">

                        <dt className="pizzaDetailLabel">Nom :</dt>
                        <dd className="pizzaDetailValue">{user.lastNameUser}</dd>

                        <dt className="pizzaDetailLabel">Prénom :</dt>
                        <dd className="pizzaDetailValue">{user.firstNameUser}</dd>

                        <dt className="pizzaDetailLabel">Pseudo :</dt>
                        <dd className="pizzaDetailValue">{user.pseudoUser}</dd>

                        <dt className="pizzaDetailLabel">Email :</dt>
                        <dd className="pizzaDetailValue">{user.emailUser}</dd>

                        <dt className="pizzaDetailLabel">Date de naissance :</dt>
                        <dd className="pizzaDetailValue">{birthdayFormatting(user.birthdayUser)}</dd>

                        <dt className="pizzaDetailLabel">Sexe :</dt>
                        <dd className="pizzaDetailValue">{user.genderUser}</dd>

                        <dt className="pizzaDetailLabel">Téléphone :</dt>
                        <dd className="pizzaDetailValue">{user.phoneUser}</dd>

                        <dt className="pizzaDetailLabel">Code postale :</dt>
                        <dd className="pizzaDetailValue">{user.postalCodeUser}</dd>

                    </dl>

                </div>
            
            </main>

            <Footer />
        </>
    )
}

export default PizzaDetailUserPage