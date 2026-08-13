import Modal from '@/components/ui/Modal';
import AdminDeleteUser from './AdminDeleteUser';
import AdminUpdateRoleUser from './AdminUpdateRoleUser';

import { formatBirthDate, formatGenderFR } from '@/utils/helpers';

function AdminSearchUser({ filteredUsers, searchUser, sortUserOption, handleSortChange, handleSearch, genderFilter, roleFilter, handleGenderFilterChange, handleRoleFilterChange, handleResetFilters, isOpen, actionModal, handleClose, styleModalCotent, userSelected, selectedRole, setSelectedRole, handleSubmitDelete, handleSubmitUpdateRole, handleClick, isSubmitting }) {

    const toggleSort = (ascOption, descOption) => {
        const value = sortUserOption === ascOption ? descOption : ascOption;
        handleSortChange({ target: { value } });
    };

    const getSortIcon = (ascOption, descOption) => {
        if (sortUserOption === ascOption) return '▲';
        if (sortUserOption === descOption) return '▼';
        return '▲/▼';
    };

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

                <div className="pizzaSearchInputContainer">

                    <input className="pizzaSearchInput" value={searchUser} name="pizzaSearch" type="text" placeholder="Rechercher un utilisateur..." onChange={handleSearch} />

                </div>

                <div className="pizzaSearchFilterContainer">
                    <label className="pizzaSearchGlutenLabel" htmlFor="genderFilter">Genre :</label>
                    <select
                        id="genderFilter"
                        className="pizzaSearchGlutenSelect selectionSearchFilter"
                        value={genderFilter}
                        onChange={handleGenderFilterChange}
                    >
                        <option value="All">Tous</option>
                        <option value="Homme">Homme</option>
                        <option value="Femme">Femme</option>
                        <option value="Autre">Autre</option>
                        <option value="Inconnu">Inconnu</option>
                    </select>

                    <label className="pizzaSearchGlutenLabel" htmlFor="roleFilter">Rôle :</label>
                    <select
                        id="roleFilter"
                        className="pizzaSearchGlutenSelect selectionSearchFilter"
                        value={roleFilter}
                        onChange={handleRoleFilterChange}
                    >
                        <option value="All">Tous</option>
                        <option value="User">User</option>
                        <option value="Admin">Admin</option>
                    </select>
                    <button type="button" className="pizzaButton pizzaButtonTable" onClick={handleResetFilters} style={{ marginLeft: '10px' }}>
                        Réinitialiser
                    </button>
                </div>

            </div>

            <div className="pizzaSearchTableContainer">

                <Modal isOpen={isOpen} onClose={handleClose} styleModalContent={styleModalCotent}>
                    
                    {modalContent[actionModal] ?? null}

                </Modal>
            
                <table className="pizzaSearchTable">

                    <thead className="pizzaSearchTableHeader">
                        <tr>
                            <th className="pizzaSearchTableHeaderCell">
                                Nom <button type="button" className="pizzaSortHeaderButton" onClick={() => toggleSort("FilterName1", "FilterName2")}> {getSortIcon("FilterName1", "FilterName2")}</button>
                            </th>
                            <th className="pizzaSearchTableHeaderCell">
                                Prénom <button type="button" className="pizzaSortHeaderButton" onClick={() => toggleSort("FilterFirstName1", "FilterFirstName2")}> {getSortIcon("FilterFirstName1", "FilterFirstName2")}</button>
                            </th>
                            <th className="pizzaSearchTableHeaderCell">
                                Pseudo <button type="button" className="pizzaSortHeaderButton" onClick={() => toggleSort("FilterUserName1", "FilterUserName2")}> {getSortIcon("FilterUserName1", "FilterUserName2")}</button>
                            </th>
                            <th className="pizzaSearchTableHeaderCell">
                                Email <button type="button" className="pizzaSortHeaderButton" onClick={() => toggleSort("FilterEmail1", "FilterEmail2")}> {getSortIcon("FilterEmail1", "FilterEmail2")}</button>
                            </th>
                            <th className="pizzaSearchTableHeaderCell">
                                Naissance <button type="button" className="pizzaSortHeaderButton" onClick={() => toggleSort("FilterBirthday1", "FilterBirthday2")}> {getSortIcon("FilterBirthday1", "FilterBirthday2")}</button>
                            </th>
                            <th className="pizzaSearchTableHeaderCell">Téléphone</th>
                            <th className="pizzaSearchTableHeaderCell">
                                Code Postal <button type="button" className="pizzaSortHeaderButton" onClick={() => toggleSort("FilterPostalCode1", "FilterPostalCode2")}> {getSortIcon("FilterPostalCode1", "FilterPostalCode2")}</button>
                            </th>
                            <th className="pizzaSearchTableHeaderCell">Genre</th>
                            <th className="pizzaSearchTableHeaderCell">Rôle</th>
                            <th className="pizzaSearchTableHeaderCell">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="pizzaSearchTableBody">

                        {filteredUsers.map((user) => (

                            <tr className="pizzaSearchTableBodyRow" key={user.id}>

                                <td className="pizzaSearchTableBodyCellAdmin">{user.lastName}</td>
                                <td className="pizzaSearchTableBodyCellAdmin">{user.firstName}</td>
                                <td className="pizzaSearchTableBodyCellAdmin">{user.userName}</td>
                                <td className="pizzaSearchTableBodyCellAdmin">{user.email}</td>
                                <td className="pizzaSearchTableBodyCellAdmin">{formatBirthDate(user.birthDate)}</td>
                                <td className="pizzaSearchTableBodyCellAdmin">{user.phoneNumber}</td>
                                <td className="pizzaSearchTableBodyCellAdmin">{user.postalCode}</td>
                                <td className="pizzaSearchTableBodyCellAdmin">{formatGenderFR(user.gender)}</td>
                                <td className="pizzaSearchTableBodyCellAdmin">{user.role}</td>
                                <td className="pizzaSearchTableBodyCellAdmin">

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
