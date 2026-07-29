import Modal from '@/components/ui/Modal';
import AdminDeleteUser from './AdminDeleteUser';
import AdminUpdateRoleUser from './AdminUpdateRoleUser';

import { formatBirthDate, formatGenderFR } from '@/utils/helpers';

function AdminSearchUser({ filteredUsers, searchUser, sortUserOption, handleSortChange, handleSearch, isOpen, actionModal, handleClose, styleModalCotent, userSelected, selectedRole, setSelectedRole, handleSubmitDelete, handleSubmitUpdateRole, handleClick, isSubmitting }) {

    const modalContent = {
        
        errorServer:(<p className="pModalServerError">Impossible de se connecter au serveur...</p>),

        updateRole: (
            <AdminUpdateRoleUser
                userSelected={userSelected}
                selectedRole={selectedRole}
                setSelectedRole={setSelectedRole}
                handleSubmitUpdateRole={handleSubmitUpdateRole}
                handleClose={handleClose}
                isSubmitting={isSubmitting}
            />
        ),

        deleteUser: (
            <AdminDeleteUser
                userSelected={userSelected}
                handleSubmitDelete={handleSubmitDelete}
                handleClose={handleClose}
                isSubmitting={isSubmitting}
            />
        ),
    };

    return (
        <>
            <div className="pizzaSearchContainer">

                <div className="pizzaSearchFilterContainer">

                    <select className="selectionSearchFilter" name="filterSearch" value={sortUserOption} onChange={handleSortChange}>

                        <option value="FilterDate1">Plus ancien utilisateur (tri par défaut)</option>
                        <option value="FilterName1">Nom alphabétique croissant</option>
                        <option value="FilterName2">Nom alphabétique décroissant</option>
                        <option value="FilterFirstName1">Prénom alphabétique croissant</option>
                        <option value="FilterFirstName2">Prénom alphabétique décroissant</option>
                        <option value="FilterUserName1">Pseudo alphabétique croissant</option>
                        <option value="FilterUserName2">Pseudo alphabétique décroissant</option>
                        <option value="FilterEmail1">Email alphabétique croissant</option>
                        <option value="FilterEmail2">Email alphabétique décroissant</option>
                        <option value="FilterBirthday1">Date de naissance plus récente</option>
                        <option value="FilterBirthday2">Date de naissance plus ancienne</option>
                        <option value="FilterGender1">Genre Homme</option>
                        <option value="FilterGender2">Genre Femme</option>
                        <option value="FilterGender3">Genre Autre</option>
                        <option value="FilterGender4">Genre Inconnu</option>
                        <option value="FilterPostalCode1">Code postal croissant</option>
                        <option value="FilterPostalCode2">Code postal décroissant</option>
                        <option value="FilterRole1">Rôle utilisateur</option>
                        <option value="FilterRole2">Rôle Admin utilisateur</option>

                    </select>

                </div>

                <div className="pizzaSearchInputContainer">

                    <input className="pizzaSearchInput" value={searchUser} name="pizzaSearch" type="text" placeholder="Rechercher un utilisateur..." onChange={handleSearch} />

                </div>

            </div>

            <div className="pizzaSearchTableContainer">

                <Modal isOpen={isOpen} onClose={handleClose} styleModalContent={styleModalCotent}>
                    
                    {modalContent[actionModal] ?? null}

                </Modal>
            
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
                            <th className="pizzaSearchTableHeaderCell">Rôle</th>
                            <th className="pizzaSearchTableHeaderCell">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="pizzaSearchTableBody">

                        {filteredUsers.map((user) => (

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
                                <td className="pizzaSearchTableBodyCell">

                                    <div className="buttonsTableContainer">

                                        <button title="Modifier le rôle de l'utilisateur" className="pizzaButton pizzaButtonTable" onClick={() => handleClick(user, "updateRole", "modalUpdateRoleContent")}> 
                                            🔑 
                                        </button>

                                        <button title="Supprimer le compte de l'utilisateur" className="pizzaButton pizzaButtonTable" onClick={() => handleClick(user, "deleteUser", "modalDeleteContent")}>
                                            ❌ 
                                        </button>

                                    </div>

                                </td>
                            </tr>

                        ))}

                    </tbody>

                </table>
                
            </div>
        </>
    );
}

export default AdminSearchUser;
