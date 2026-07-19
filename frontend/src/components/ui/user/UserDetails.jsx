import { formatBirthDate, formatGenderFR } from '@/utils/helpers';

function UserDetails({ user }){

    return (
        <>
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
        </>
    );
}

export default UserDetails;
