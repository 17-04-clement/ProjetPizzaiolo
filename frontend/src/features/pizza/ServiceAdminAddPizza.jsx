import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import MessageSuccess from '@/components/ui/MessageSuccess';
import AdminAddPizzaForm from '@/components/ui/pizza/AdminAddPizzaForm';

import { useAuth } from '@/hooks/useAuth';
import { savePizza, uploadPizza } from '@/api/PizzaApi';

function ServiceAdminAddPizza() {

    const navigate = useNavigate();

    const { token, loadPizzas } = useAuth();

    const [serverError, setServerError] = useState("");
    const [messageSuccess, setMessageSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [imageFile, setImageFile] = useState(null);
    const [form, setForm] = useState({
        name: "",
        price: "",
        containsGluten: true,
        description: "",
        ingredients: "",
        imageURL: "",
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
            await loadPizzas();
            navigate("/dashboard/pizzas/manage");
        }, 1500);

        return () => clearTimeout(timer);
    }, [messageSuccess, navigate, loadPizzas]);

    const handleSubmitCreate = async (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        setIsSubmitting(true);
        setServerError("");

        try {

            const formData = new FormData();

            formData.append("image", imageFile);

            const imageUrl = await uploadPizza(formData, token);

            const newPizzadata = {
                "name": form.name,
                "price": form.price,
                "containsGluten": form.containsGluten,
                "description": form.description,
                "ingredients": form.ingredients,
                "imageURL": imageUrl,
            }

            await savePizza(newPizzadata, token);
            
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

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            setImageFile(file);
        }
    };

    return (
        <>
            {messageSuccess ? (
                <MessageSuccess message="✅ La pizza à été créé avec succés ! ✅" />
            ) : ( <AdminAddPizzaForm
                    form={form}
                    handleSubmitCreate={handleSubmitCreate}
                    handleChange={handleChange}
                    handleImageChange={handleImageChange}
                    serverError={serverError}
                />
            )}
       </>
    );
}

export default ServiceAdminAddPizza;
