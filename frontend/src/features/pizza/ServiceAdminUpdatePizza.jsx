import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import MessageSuccess from '@/components/ui/MessageSuccess';
import AdminUpdatePizzaForm from '@/components/ui/pizza/AdminUpdatePizzaForm';

import { useAuth } from '@/hooks/useAuth';
import { updatePizza, uploadPizza } from '@/api/PizzaApi';

function ServiceAdminUpdatePizza({ pizza }) {

    const navigate = useNavigate();

    const { token, loadPizzas } = useAuth();

    const [messageSuccess, setMessageSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [imageFile, setImageFile] = useState(null);
    const [form, setForm] = useState({
        name: pizza.name,
        price: pizza.price,
        containsGluten: pizza.containsGluten,
        description: pizza.description,
        ingredients: pizza.ingredients,
        imageURL: pizza.imageURL,
    });

    useEffect(() => {
        if (!messageSuccess) return;

        const timer = setTimeout(async () => {
            await loadPizzas();
            navigate("/dashboard/pizzas");
        }, 1500);

        return () => clearTimeout(timer);
    }, [messageSuccess, navigate, loadPizzas]);

    const handleSubmitUpdate = async (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }
        
        setIsSubmitting(true);

        try {

            let imageUrl = form.imageURL;

            if (imageFile) {

                const formData = new FormData();

                formData.append("image", imageFile);

                imageUrl = await uploadPizza(formData, token);
            }

            const pizzaUpdateData = {
                ...form,
                imageURL: imageUrl,
            };

            await updatePizza(pizzaUpdateData, pizza.id, token);

            setMessageSuccess(true);

        } catch (e) {
            console.error(e);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]:
                name === "containsGluten"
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
                <MessageSuccess message="✅ La pizza à été modifié avec succés ! ✅" />
            ) : ( <AdminUpdatePizzaForm
                    form={form}
                    handleSubmitUpdate={handleSubmitUpdate}
                    handleChange={handleChange}
                    handleImageChange={handleImageChange}
                />
            )}
        </>
    );
}

export default ServiceAdminUpdatePizza;
