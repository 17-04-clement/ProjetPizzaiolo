import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import AdminUpdatePizzaForm from '@/components/ui/AdminUpdatePizzaForm';

import { useAuth } from '@/hooks/useAuth';
import { updatePizza, uploadPizza } from '@/api/PizzaApi';

function ServiceAdminUpdateForm({ pizza }) {

    const navigate = useNavigate();

    const { token, loadPizzas } = useAuth();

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

            await loadPizzas();

            navigate("/dashboard/pizzas");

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
        <AdminUpdatePizzaForm
            form={form}
            handleSubmitUpdate={handleSubmitUpdate}
            handleChange={handleChange}
            handleImageChange={handleImageChange}
        />
    );
}

export default ServiceAdminUpdateForm;
