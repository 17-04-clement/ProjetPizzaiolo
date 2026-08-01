import { useMemo, useState } from 'react';

import { formatGenderFR } from '@/utils/helpers';

export function useUserFilter(users, initialSearch = "", initialSort = "FilterDate1", initialGender = "All", initialRole = "All") {

    const [searchUser, setSearchUser] = useState(initialSearch);
    const [sortUserOption, setSortUserOption] = useState(initialSort);
    const [genderFilter, setGenderFilter] = useState(initialGender);
    const [roleFilter, setRoleFilter] = useState(initialRole);

    const sortUsers = (list, option) => {
        const sorted = [...list];

        switch (option) {

            case "FilterName1":
                return sorted.sort((a, b) => a.lastName.localeCompare(b.lastName));

            case "FilterName2":
                return sorted.sort((a, b) => b.lastName.localeCompare(a.lastName));

            case "FilterFirstName1":
                return sorted.sort((a, b) => a.firstName.localeCompare(b.firstName));

            case "FilterFirstName2":
                return sorted.sort((a, b) => b.firstName.localeCompare(a.firstName));

            case "FilterUserName1":
                return sorted.sort((a, b) => a.userName.localeCompare(b.userName));

            case "FilterUserName2":
                return sorted.sort((a, b) => b.userName.localeCompare(a.userName));

            case "FilterEmail1":
                return sorted.sort((a, b) => a.email.localeCompare(b.email)); 

            case "FilterEmail2":
                return sorted.sort((a, b) => b.email.localeCompare(a.email)); 

            case "FilterBirthday1":
                return sorted.sort((a, b) => new Date(b.birthDate) - new Date(a.birthDate));

            case "FilterBirthday2":
                return sorted.sort((a, b) => new Date(a.birthDate) - new Date(b.birthDate));

            case "FilterGender1":
                return sorted.filter(u => formatGenderFR(u.gender) === "Homme");
            
            case "FilterGender2":
                return sorted.filter(u => formatGenderFR(u.gender) === "Femme");

            case "FilterGender3":
                return sorted.filter(u => formatGenderFR(u.gender) === "Autre");
            
            case "FilterGender4":
                return sorted.filter(u => formatGenderFR(u.gender) === "Inconnu");

            case "FilterPostalCode1":
                return sorted.sort((a, b) => (a.postalCode ?? "").localeCompare(b.postalCode ?? ""));

            case "FilterPostalCode2":
                return sorted.sort((a, b) => (b.postalCode ?? "").localeCompare(a.postalCode ?? ""));

            case "FilterRole1":
                return sorted.filter(u => u.role === "User");

            case "FilterRole2":
                return sorted.filter(u => u.role === "Admin");

            case "FilterDate1":
                return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

            case "FilterDate2":
                return sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

            default:
                return sorted;
        }
    };

    const filteredUsers = useMemo(() => {
        let result = [...users];

        if (genderFilter && genderFilter !== "All") {
            result = result.filter(u => formatGenderFR(u.gender) === genderFilter);
        }

        if (roleFilter && roleFilter !== "All") {
            result = result.filter(u => u.role === roleFilter);
        }

        if (searchUser) {
            result = result.filter(u => 
                u.lastName.toLowerCase().includes(searchUser.toLowerCase()) 
                || 
                u.firstName.toLowerCase().includes(searchUser.toLowerCase())
                ||
                u.userName.toLowerCase().includes(searchUser.toLowerCase())
            );
        }

        result = sortUsers(result, sortUserOption);

        return result;
    }, [users, searchUser, sortUserOption, genderFilter, roleFilter]);

    return {
        filteredUsers,
        searchUser,
        sortUserOption,
        genderFilter,
        roleFilter,
        setSearchUser,
        setSortUserOption,
        setGenderFilter,
        setRoleFilter,
    };
}
