import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import MessageSuccess from '@/components/ui/MessageSuccess';
import UdpateInformationsUserForm from '@/components/ui/user/UdpateInformationsUserForm';

import { useAuth } from '@/hooks/useAuth';
import { capitalizeFirstLetter, formatBirthDateForInput, formatPhoneNumberInput } from '@/utils/helpers';

function ServiceUpdateInformations(){

    const navigate = useNavigate();
    const { user, updateUserProfile } = useAuth();

    const [messageUpdateUser, setMessageUpdateUser] = useState(false);
    const [form, setForm] = useState(null);

    const buildFormState = (currentUser) => ({
        lastName: currentUser?.lastName || "",
        firstName: currentUser?.firstName || "",
        userName: currentUser?.userName || "",
        email: currentUser?.email || "",
        birthDate: currentUser?.birthDate || "",
        gender: currentUser?.gender || "",
        phoneNumber: currentUser?.phoneNumber || "",
        postalCode: currentUser?.postalCode || ""
    });

    const formValues = form ?? (user ? buildFormState(user) : null);

    useEffect(() => {
        if (!messageUpdateUser) return;

        const timer = setTimeout(() => {
            navigate("/dashboard/profile");
        }, 2000);

        return () => clearTimeout(timer);
    }, [messageUpdateUser, navigate]);

    if (!formValues || !user) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...(prev ?? buildFormState(user)),
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const updatedUser = {
                lastName: capitalizeFirstLetter(formValues.lastName),
                firstName: capitalizeFirstLetter(formValues.firstName),
                userName: capitalizeFirstLetter(formValues.userName),
                birthDate: formatBirthDateForInput(formValues.birthDate),
                email: formValues.email,
                gender: formValues.gender,
                phoneNumber: `+33${formatPhoneNumberInput(formValues.phoneNumber)}`,
                postalCode: formValues.postalCode
            };

            await updateUserProfile(updatedUser);

            setMessageUpdateUser(true);

        } catch (e) {
            console.error(e);
        }
    };

    return(
        <>
            {messageUpdateUser ? (
                <MessageSuccess message="✅ La mise à jour de vos informations a réussie ! ✅" />
            ) : (
                <UdpateInformationsUserForm 
                    formValues={formValues}
                    handleSubmit={handleSubmit}
                    handleChange={handleChange}
                    formatBirthDateForInput={formatBirthDateForInput}
                    formatPhoneNumberInput={formatPhoneNumberInput}
                />
            )}
        </>
    );
}

export default ServiceUpdateInformations;
