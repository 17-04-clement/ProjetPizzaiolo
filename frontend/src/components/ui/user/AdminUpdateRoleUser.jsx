const ROLE_OPTIONS = ["User", "Admin"];

function AdminUpdateRoleUser({ userSelected, selectedRole, setSelectedRole, handleSubmitUpdateRole, handleClose, isSubmitting }){

    const selectableRoles = userSelected?.role
        ? ROLE_OPTIONS.filter((role) => role !== userSelected.role)
        : ROLE_OPTIONS;

    return (
        <>
            <h2 className="h2TitleModal">Modifier le rôle de l'utilisateur...</h2>
                            
            <p className="pModal">Voulez vous vraiment modifier le rôle de l'Utilisateur {userSelected.userName} ?</p>

            <label className="modalRoleLabel" htmlFor="selectRoleUser">Nouveau rôle</label>
            <select
                id="selectRoleUser"
                className="selectionSearchFilter"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
            >
                {selectableRoles.map((role) => (
                    <option key={role} value={role}>
                        {role}
                    </option>
                ))}
            </select>

            <div className="buttonContainerConfirm">

                <button className="buttonYes" onClick={handleSubmitUpdateRole} disabled={isSubmitting}>
                    {isSubmitting ? "Oui..." : "Oui"}
                </button>

                <button className="buttonNo" onClick={handleClose} disabled={isSubmitting}>
                    {isSubmitting ? "Non..." : "Non"}
                </button>

            </div>

        </>
    );
}

export default AdminUpdateRoleUser;
