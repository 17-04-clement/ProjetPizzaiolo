import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import MessageSuccess from '@/components/ui/MessageSuccess';
import UdpatePasswordUserForm from '@/components/ui/user/UpdatePasswordUserForm';

import { useAuth } from '@/hooks/useAuth';
import { changePasswordUser } from '@/api/UserApi';

function ServiceUpdatePassword(){

    const navigate = useNavigate();
    const { token } = useAuth();

    const [messageUpdateUser, setMessageUpdateUser] = useState(false);
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        currentPasswordUser: "",
        passwordUser: "",
        passwordConfirmUser: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        // reset error si utilisateur modifie un champ
        if (
            name === "passwordUser" ||
            name === "passwordConfirmUser" ||
            name === "currentPasswordUser"
        ) {
            setError("");
        }

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (form.passwordUser !== form.passwordConfirmUser) {
            setError("Les nouveaux mots de passe ne correspondent pas");
            return;
        }

        try {
            const payload = {
                currentPassword: form.currentPasswordUser,
                newPassword: form.passwordUser,
                confirmPassword: form.passwordConfirmUser
            };

            const result = await changePasswordUser(payload, token);

            if (result.success) {
                setMessageUpdateUser(true);
            } else {
                setError(result.message);
            }

        } catch (e) {
            console.error(e);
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
                    error={error}
                />
            )}
        </>
    );
}

export default ServiceUpdatePassword;
