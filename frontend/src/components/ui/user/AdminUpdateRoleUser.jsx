const ROLE_OPTIONS = ["User", "Admin"];

function AdminUpdateRoleUser({ userSelected, selectedRole, setSelectedRole, handleSubmitUpdateRole, handleClose, isSubmitting }){

    const selectableRoles = userSelected?.role
        ? ROLE_OPTIONS.filter((role) => role !== userSelected.role)
        : ROLE_OPTIONS;

    return (
        <>
            <h2 className="modal-title">Modifier le rôle de l'utilisateur...</h2>
                            
            <p className="modal-text">Voulez vous vraiment modifier le rôle de l'Utilisateur {userSelected.userName} ?</p>

            <label className="modal-label--role" htmlFor="selectRoleUser">Nouveau rôle</label>
            <select
                id="selectRoleUser"
                className="filter-select-role"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
            >
                {selectableRoles.map((role) => (
                    <option key={role} value={role}>
                        {role}
                    </option>
                ))}
            </select>

            <div className="modal-confirm-container">

                <button className="modal__confirm-button" onClick={handleSubmitUpdateRole} disabled={isSubmitting}>
                    {isSubmitting ? "Oui..." : "Oui"}
                </button>

                <button className="modal__cancel-button" onClick={handleClose} disabled={isSubmitting}>
                    {isSubmitting ? "Non..." : "Non"}
                </button>

            </div>

        </>
    );
}

export default AdminUpdateRoleUser;
