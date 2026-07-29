import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import LoginUserForm from '@/components/ui/user/LoginUserForm';

import { useAuth } from "@/hooks/useAuth";
import { loginUser } from '@/api/UserApi';

function ServiceLogin() {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [error, setError] = useState("");
    const [serverError, setServerError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        emailUser: "",
        passwordUser: ""
    });

    function handleChange(e){
        const { name, value } = e.target;

        if (name === "passwordUser" || name === "emailUser"){
            setError("");
            setServerError("");
        }

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    const isBackendUnavailable = (error) => {
        return (
            error?.message === 'Failed to fetch' ||
            error?.message === 'SERVER_ERROR' ||
            (typeof error?.status === 'number' && error.status >= 500) ||
            error?.status === 0
        );
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        
        if (isSubmitting) {
            return;
        }

        setIsSubmitting(true);
        setError("");
        setServerError("");

        try {

            const result = await loginUser({
                email: formData.emailUser,
                password: formData.passwordUser
            });

            await login(result.user, result.token);

            navigate("/dashboard");

        } catch (error) {

            if (isBackendUnavailable(error)) {
                setServerError("Impossible de se connecter au serveur.");
            } else {
                setError("Email ou mot de passe incorrect");
            }
            
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <LoginUserForm 
            formData={formData}
            handleSubmit={handleSubmit}
            handleChange={handleChange}
            isSubmitting={isSubmitting}
            error={error}
            serverError={serverError}
        />
    );
}

export default ServiceLogin;
