import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import MessageSuccess from '@/components/ui/MessageSuccess';
import UpdatePizzaCustomForm from '@/components/ui/pizza/UpdatePizzaCustomForm';

import { useAuth } from '@/hooks/useAuth';
import { updateCustomPizza } from '@/api/CustomPizzaApi';

function ServiceUpdateCustomPizza({ pizza }) {

    const navigate = useNavigate();

    const { token, loadCustomPizzas } = useAuth();

    const [serverError, setServerError] = useState("");
    const [messageSuccess, setMessageSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState({
        name: pizza.name,
        containsGluten: pizza.containsGluten,
        description: pizza.description,
        ingredients: pizza.ingredients,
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

    const handleSubmitUpdate = async (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }
        
        setIsSubmitting(true);
        setServerError("");

        try {

            const pizzaUpdateData = {
                ...form
            };

            await updateCustomPizza(pizzaUpdateData, pizza.id, token);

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
            [name]:
                name === "containsGluten"
                    ? value === "true"
                    : value,
        }));
    };

        return (
        <>
            {messageSuccess ? (
                <MessageSuccess message="✅ La pizza customisée à été modifié avec succés ! ✅" />
            ) : ( <UpdatePizzaCustomForm
                    form={form}
                    handleSubmitUpdate={handleSubmitUpdate}
                    handleChange={handleChange}
                    serverError={serverError}
                />
            )}
        </>
    );
}

export default ServiceUpdateCustomPizza;
