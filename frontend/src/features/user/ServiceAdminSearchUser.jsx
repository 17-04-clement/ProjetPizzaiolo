import { useState } from 'react';

import AdminSearchUser from '@/components/ui/user/AdminSearchUser';

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage';

import { useAuth } from '@/hooks/useAuth';
import { deleteUser } from '@/api/UserApi';
import { changeRoleUser } from '@/api/UserApi';

const ROLE_OPTIONS = ["User", "Admin"];

function ServiceAdminSearchUser() {

    const [isOpen, setIsOpen] = useState(false);
    const [styleModalCotent, setStyleModalContent] = useState("");
    const [userSelected, setUserSelected] = useState(null);
    const [actionModal, setActionModal] = useState("");
    const [selectedRole, setSelectedRole] = useState("User");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { 
        token,
        usersError,
        usersLoading,
        updateURLUserSearch,
        setSortUserOption,
        setSearchUser,
        setGenderFilter,
        setRoleFilter,
        sortUserOption,
        searchUser,
        genderFilter,
        roleFilter,
        filteredUsers,
        loadUsers,
    } = useAuth();

    const handleSearch = (e) => {
        const value = e.target.value;

        setSearchUser(value);
        updateURLUserSearch(value, sortUserOption);
    };

    const handleSortChange = (e) => {
        const value = e.target.value;

        setSortUserOption(value);
        updateURLUserSearch(searchUser, value, genderFilter, roleFilter);
    };

    const handleGenderFilterChange = (e) => {
        const value = e.target.value;

        setGenderFilter(value);
        updateURLUserSearch(searchUser, sortUserOption, value, roleFilter);
    };

    const handleRoleFilterChange = (e) => {
        const value = e.target.value;

        setRoleFilter(value);
        updateURLUserSearch(searchUser, sortUserOption, genderFilter, value);
    };

    const handleResetFilters = () => {
        setSearchUser("");
        setSortUserOption("FilterDefault");
        setGenderFilter("All");
        setRoleFilter("All");
        updateURLUserSearch("", "FilterDefault", "All", "All");
    };

    const getSelectableRoles = (currentRole) => {
        if (!currentRole) {
            return ROLE_OPTIONS;
        }

        const filteredRoles = ROLE_OPTIONS.filter((role) => role !== currentRole);

        return filteredRoles.length > 0 ? filteredRoles : [currentRole];
    };

    const handleClick = (user, action, style) => {
        setIsSubmitting(false);
        setIsOpen(true);
        setUserSelected(user);
        setStyleModalContent(style);
        setActionModal(action);
        setSelectedRole(getSelectableRoles(user.role)[0] ?? "User");
    };

    const handleClose = () => {
        setIsOpen(false);
    };

    const handleSubmitUpdateRole = async (e) => {
        e.preventDefault();

        if (!userSelected || !selectedRole) {
            return;
        }

        if (isSubmitting) {
            return;
        }

        setIsSubmitting(true);

        try {
            const roleData = { role: selectedRole };

            await changeRoleUser(userSelected.id, roleData, token);

            await loadUsers();

            handleClose();

        } catch {
            setActionModal("errorServer");

        } finally {
            setIsSubmitting(false);
        }
    }

    const handleSubmitDelete = async (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        setIsSubmitting(true);

        try {
            await deleteUser(userSelected.id, token);

            await loadUsers();

            handleClose();

        } catch {
            setActionModal("errorServer");

        } finally {
            setIsSubmitting(false);
        }
    };

    if (usersLoading) {
        return (
            <LoadingOrErrorPage 
                textHeader={"Chargement des utilisateurs"}
                textP={"Veuillez patientez pendant le chargement des utilisateurs..."}
            />
        );
    }

    if (usersError) {
        return (
            <LoadingOrErrorPage 
                textHeader={"Erreur du serveur"} 
                textP={usersError}
            />
        );
    }

    return (
        <AdminSearchUser 
            filteredUsers={filteredUsers}
            searchUser={searchUser} 
            sortUserOption={sortUserOption}
            handleSortChange={handleSortChange}
            handleSearch={handleSearch}
            genderFilter={genderFilter}
            roleFilter={roleFilter}
            handleGenderFilterChange={handleGenderFilterChange}
            handleRoleFilterChange={handleRoleFilterChange}
            isOpen={isOpen}
            actionModal={actionModal}
            handleClose={handleClose}
            styleModalCotent={styleModalCotent}
            userSelected={userSelected}
            selectedRole={selectedRole}
            setSelectedRole={setSelectedRole}
            handleSubmitUpdateRole={handleSubmitUpdateRole}
            handleSubmitDelete={handleSubmitDelete}
            handleClick={handleClick}
            handleResetFilters={handleResetFilters}
            isSubmitting={isSubmitting}
        />
    );
}

export default ServiceAdminSearchUser;
