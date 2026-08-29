import Modal from '@/components/ui/Modal';
import AdminDeleteUser from './AdminDeleteUser';
import AdminUpdateRoleUser from './AdminUpdateRoleUser';

import { formatBirthDate, formatGenderFR } from '@/utils/helpers';

function AdminSearchUser({ 
    filteredUsers,
    searchUser,
    sortUserOption,
    handleSortChange,
    handleSearch,
    genderFilter,
    roleFilter,
    handleGenderFilterChange,
    handleRoleFilterChange,
    handleResetFilters,
    isOpen,
    actionModal,
    handleClose,
    styleModalCotent,
    userSelected,
    selectedRole,
    setSelectedRole,
    handleSubmitDelete,
    handleSubmitUpdateRole,
    handleClick, 
    isSubmitting }) {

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
        
        errorServer:(<p className="modal-server-error">Impossible de se connecter au serveur...</p>),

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
            <div className="search-filter-container">

                <div className="search-container">

                    <input className="search-input" value={searchUser} name="pizzaSearch" type="text" placeholder="Rechercher un utilisateur..." onChange={handleSearch} />

                </div>

                <div className="filter-container">

                    <label className="filter-label" htmlFor="genderFilter">Genre :</label>
                    <select
                        id="genderFilter"
                        className="filter-select-options"
                        value={genderFilter}
                        onChange={handleGenderFilterChange}
                    >
                        <option value="All">Tous</option>
                        <option value="Homme">Homme</option>
                        <option value="Femme">Femme</option>
                        <option value="Autre">Autre</option>
                        <option value="Inconnu">Inconnu</option>
                    </select>

                    <label className="filter-label" htmlFor="roleFilter">Rôle :</label>
                    <select
                        id="roleFilter"
                        className="filter-select-options"
                        value={roleFilter}
                        onChange={handleRoleFilterChange}
                    >
                        <option value="All">Tous</option>
                        <option value="User">User</option>
                        <option value="Admin">Admin</option>
                    </select>
                    <button type="button" className="default-button table-default-button" onClick={handleResetFilters} style={{ width: 'auto', marginLeft: '10px' }}>
                        Réinitialiser
                    </button>
                </div>

            </div>

            <div className="table-container">

                <Modal isOpen={isOpen} onClose={handleClose} styleModalContent={styleModalCotent}>
                    
                    {modalContent[actionModal] ?? null}

                </Modal>
            
                <table className="table-collection">

                    <thead className="table-header-collection">
                        <tr>
                            <th className="table-header-cell-collection">
                                Nom <button type="button" className="table-sort-button" onClick={() => toggleSort("FilterName1", "FilterName2")}> {getSortIcon("FilterName1", "FilterName2")}</button>
                            </th>
                            <th className="table-header-cell-collection">
                                Prénom <button type="button" className="table-sort-button" onClick={() => toggleSort("FilterFirstName1", "FilterFirstName2")}> {getSortIcon("FilterFirstName1", "FilterFirstName2")}</button>
                            </th>
                            <th className="table-header-cell-collection">
                                Pseudo <button type="button" className="table-sort-button" onClick={() => toggleSort("FilterUserName1", "FilterUserName2")}> {getSortIcon("FilterUserName1", "FilterUserName2")}</button>
                            </th>
                            <th className="table-header-cell-collection">
                                Email <button type="button" className="table-sort-button" onClick={() => toggleSort("FilterEmail1", "FilterEmail2")}> {getSortIcon("FilterEmail1", "FilterEmail2")}</button>
                            </th>
                            <th className="table-header-cell-collection">
                                Naissance <button type="button" className="table-sort-button" onClick={() => toggleSort("FilterBirthday1", "FilterBirthday2")}> {getSortIcon("FilterBirthday1", "FilterBirthday2")}</button>
                            </th>
                            <th className="table-header-cell-collection">Téléphone</th>
                            <th className="table-header-cell-collection">
                                Code Postal <button type="button" className="table-sort-button" onClick={() => toggleSort("FilterPostalCode1", "FilterPostalCode2")}> {getSortIcon("FilterPostalCode1", "FilterPostalCode2")}</button>
                            </th>
                            <th className="table-header-cell-collection">Genre</th>
                            <th className="table-header-cell-collection">Rôle</th>
                            <th className="table-header-cell-collection">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="pizzaSearchTableBody">

                        {filteredUsers.map((user) => (

                            <tr className="table-row-collection" key={user.id}>

                                <td className="table-body-cell-collection">{user.lastName}</td>
                                <td className="table-body-cell-collection">{user.firstName}</td>
                                <td className="table-body-cell-collection">{user.userName}</td>
                                <td className="table-body-cell-collection">{user.email}</td>
                                <td className="table-body-cell-collection">{formatBirthDate(user.birthDate)}</td>
                                <td className="table-body-cell-collection">{user.phoneNumber}</td>
                                <td className="table-body-cell-collection">{user.postalCode}</td>
                                <td className="table-body-cell-collection">{formatGenderFR(user.gender)}</td>
                                <td className="table-body-cell-collection">{user.role}</td>
                                <td className="table-body-cell-collection">

                                    <div className="table-buttons-container">

                                        <button title="Modifier le rôle de l'utilisateur" className="default-button table-default-button" onClick={() => handleClick(user, "updateRole", "modal-content--update-role")}> 
                                            🔑 
                                        </button>

                                        <button title="Supprimer le compte de l'utilisateur" className="default-button table-default-button" onClick={() => handleClick(user, "deleteUser", "modal-content--delete")}>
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
