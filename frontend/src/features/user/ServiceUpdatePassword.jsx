import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import MessageSuccess from '@/components/ui/MessageSuccess';
import UdpatePasswordUserForm from '@/components/ui/user/UpdatePasswordUserForm';

import { useAuth } from '@/hooks/useAuth';
import { changePasswordUser } from '@/api/UserApi';

function ServiceUpdatePassword(){

    const navigate = useNavigate();
    const { token } = useAuth();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [messageUpdateUser, setMessageUpdateUser] = useState(false);
    const [error, setError] = useState("");
    const [serverError, setServerError] = useState("");

    const [form, setForm] = useState({
        currentPasswordUser: "",
        passwordUser: "",
        passwordConfirmUser: ""
    });

    const isBackendUnavailable = (error) => {
        return (
            error?.message === 'Failed to fetch' ||
            error?.message === 'SERVER_ERROR' ||
            (typeof error?.status === 'number' && error.status >= 500) ||
            error?.status === 0
        );
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        // reset error si utilisateur modifie un champ
        if (
            name === "passwordUser" ||
            name === "passwordConfirmUser" ||
            name === "currentPasswordUser"
        ) {
            setError("");
            setServerError("");
        }

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (isSubmitting) {
            return;
        }

        if (form.passwordUser !== form.passwordConfirmUser) {
            setError("Les nouveaux mots de passe ne correspondent pas");
            return;
        }

        setIsSubmitting(true);
        setServerError("");

        try {
            const payload = {
                currentPassword: form.currentPasswordUser,
                newPassword: form.passwordUser,
                confirmPassword: form.passwordConfirmUser
            };

            await changePasswordUser(payload, token);

            setMessageUpdateUser(true);

        } catch (error) {

            if (isBackendUnavailable(error)) {
                setServerError("Impossible de se connecter au serveur.");
            } else {
                setError("Mauvais mot de passe actuel");
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        if (!messageUpdateUser) return;

        const timer = setTimeout(() => {
            navigate("/dashboard/profile");
        }, 2000);

        return () => clearTimeout(timer);
    }, [messageUpdateUser, navigate]);

    return (
        <>
            {messageUpdateUser ? (
                <MessageSuccess message="✅ Votre mot de passe a été mis à jour avec succès ! ✅" />
            ) : (
                <UdpatePasswordUserForm
                    form={form}
                    handleSubmit={handleSubmit}
                    handleChange={handleChange}
                    isSubmitting={isSubmitting}
                    error={error}
                    serverError={serverError}
                />
            )}
        </>
    );
}

export default ServiceUpdatePassword;
