import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import MessageSuccess from '@/components/ui/MessageSuccess';
import UdpateInformationsUserForm from '@/components/ui/user/UdpateInformationsUserForm';

import { useAuth } from '@/hooks/useAuth';
import { capitalizeFirstLetter, formatBirthDateForInput, formatPhoneNumberInput } from '@/utils/helpers';

function ServiceUpdateInformations(){

    const navigate = useNavigate();
    const { user, updateUserProfile } = useAuth();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [messageUpdateUser, setMessageUpdateUser] = useState(false);
    const [form, setForm] = useState(null);
    const [serverError, setServerError] = useState("");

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

    const isBackendUnavailable = (error) => {
        return (
            error?.message === 'Failed to fetch' ||
            error?.message === 'SERVER_ERROR' ||
            (typeof error?.status === 'number' && error.status >= 500) ||
            error?.status === 0
        );
    };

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

        setServerError("");

        setForm((prev) => ({
            ...(prev ?? buildFormState(user)),
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isSubmitting) {
            return;
        }

        setIsSubmitting(true);
        setServerError("");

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

        } catch (error) {

            if (isBackendUnavailable(error)) {
                setServerError("Impossible de se connecter au serveur.");
            }
            
        } finally {
            setIsSubmitting(false);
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
                    isSubmitting={isSubmitting}
                    formatBirthDateForInput={formatBirthDateForInput}
                    formatPhoneNumberInput={formatPhoneNumberInput}
                    serverError={serverError}
                />
            )}
        </>
    );
}

export default ServiceUpdateInformations;
