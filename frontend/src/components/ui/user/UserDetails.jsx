import { formatBirthDate, formatGenderFR } from '@/utils/helpers';

function UserDetails({ user }){

    return (
        <>
            <div className="details-container">
            
                <dl className="details-collection">

                    <dt className="details-label">Nom :</dt>
                    <dd className="details-value">{user.lastName || "-"}</dd>

                    <dt className="details-label">Prénom :</dt>
                    <dd className="details-value">{user.firstName || "-"}</dd>

                    <dt className="details-label">Pseudo :</dt>
                    <dd className="details-value">{user.userName || "-"}</dd>

                    <dt className="details-label">Email :</dt>
                    <dd className="details-value">{user.email || "-"}</dd>

                    <dt className="details-label">Date de naissance :</dt>
                    <dd className="details-value">{formatBirthDate(user.birthDate) || "-"}</dd>

                    <dt className="details-label">Sexe :</dt>
                    <dd className="details-value">{formatGenderFR(user.gender) || "-"}</dd>

                    <dt className="details-label">Téléphone :</dt>
                    <dd className="details-value">{user.phoneNumber || "-"}</dd>

                    <dt className="details-label">Code postale :</dt>
                    <dd className="details-value">{user.postalCode || "-"}</dd>

                </dl>

            </div>
        </>
    );
}

export default UserDetails;
