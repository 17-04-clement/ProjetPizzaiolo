import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import MessageSuccess from '@/components/ui/MessageSuccess';
import AddPizzaCustomForm from '@/components/ui/pizza/AddPizzaCustomForm';

import { useAuth } from '@/hooks/useAuth';
import { saveCustomPizza } from '@/api/CustomPizzaApi';

function ServiceAddCustomPizza() {

    const navigate = useNavigate();

    const { token, loadCustomPizzas } = useAuth();

    const [serverError, setServerError] = useState("");
    const [messageSuccess, setMessageSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState({
        name: "",
        containsGluten: true,
        description: "",
        ingredients: "",
    });

    const isBackendUnavailable = (error) => {
        return (
            error?.message === 'Failed to fetch' ||
            error?.message === 'SERVER_ERROR' ||
            (typeof error?.status === 'number' && error.status >= 500) ||
            error?.status === 0
        );
    };

    useEffect(() => {
        if (!messageSuccess) return;

        const timer = setTimeout(async () => {
            await loadCustomPizzas();
            navigate("/dashboard/pizzas/custom");
        }, 1500);

        return () => clearTimeout(timer);
    }, [messageSuccess, navigate, loadCustomPizzas]);

    const handleSubmitCreate = async (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        setIsSubmitting(true);
        setServerError("");

        try {

            const newPizzaCustomdata = {
                "name": form.name,
                "containsGluten": form.containsGluten,
                "description": form.description,
                "ingredients": form.ingredients,
            }

            await saveCustomPizza(newPizzaCustomdata, token);
            
            setMessageSuccess(true);

        } catch (error) {

            if (isBackendUnavailable(error)) {
                setServerError("Impossible de se connecter au serveur.");
            }

        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setServerError("");

        setForm((prev) => ({
            ...prev,
            [name]: name === "containsGluten"
                ? value === "true"
                : value,
        }));
    };

    return (
        <>
            {messageSuccess ? (
                <MessageSuccess message="✅ Votre pizza customisée à été créé avec succés ! ✅" />
            ) : ( <AddPizzaCustomForm
                    form={form}
                    handleSubmitCreate={handleSubmitCreate}
                    handleChange={handleChange}
                    serverError={serverError}
                />
            )}
       </>
    );

}

export default ServiceAddCustomPizza;
