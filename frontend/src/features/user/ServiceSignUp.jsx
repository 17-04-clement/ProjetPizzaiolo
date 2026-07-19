import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import SignUpUserForm from '@/components/ui/user/SignUpUserForm';

import { useAuth } from '@/hooks/useAuth';
import { capitalizeFirstLetter } from '@/utils/helpers';
import { saveUser, loginUser } from '@/api/UserApi';

function ServiceSignUp() {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        lastNameUser: "",
        firstNameUser: "",
        pseudoUser: "",
        emailUser: "",
        passwordUser: "",
        passwordConfirmUser: "",
        birthdayUser: "",
        genderUser: "",
        phoneUser: "",
        postalCodeUser: ""
    });

    function handleChange(e) {
        const { name, value, type, checked } = e.target;

        let newValue = value;

        if (name === "phoneUser") {
            newValue = value.replace(/\D/g, "").slice(0, 10);
        }

        if (name === "postalCodeUser") {
            newValue = value.replace(/\D/g, "").slice(0, 5);
        }

        if (name === "passwordUser" || name === "passwordConfirmUser" || name === "emailUser"){
            setError("");
        }

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : newValue,
        }));
    }

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        if (formData.passwordUser !== formData.passwordConfirmUser) {
            setError("Les mots de passe ne correspondent pas");
            return;
        }

        setIsSubmitting(true);
        setError("");

        try {
            const registerPayload = {
                lastName: capitalizeFirstLetter(formData.lastNameUser),
                firstName: capitalizeFirstLetter(formData.firstNameUser),
                userName: capitalizeFirstLetter(formData.pseudoUser),
                email: formData.emailUser,
                password: formData.passwordUser,
                birthDate: formData.birthdayUser,
                gender: formData.genderUser,
                phoneNumber: `+33${formData.phoneUser}`,
                postalCode: formData.postalCodeUser
            };

            await saveUser(registerPayload);

            const result = await loginUser({
                email: registerPayload.email,
                password: registerPayload.password
            });

            await login(result.user, result.token);

            navigate("/dashboard");

        } catch (error) {
            setError(error.message || "Une erreur est survenue pendant l'inscription");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <SignUpUserForm 
            formData={formData}
            handleSubmit={handleSubmit}
            handleChange={handleChange}
            isSubmitting={isSubmitting}
            error={error}
        />
    );
}

export default ServiceSignUp;
