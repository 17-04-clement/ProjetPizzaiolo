const API_BASE_URL = 'https://localhost:7204/api/v1';
const API_URL_PIZZAS = `${API_BASE_URL}/pizzas`;
const API_URL_UPLOAD_IMAGE_PIZZA = `${API_BASE_URL}/upload`;

async function request(url, options = {}, parseJson = true) {

    const headers = {
        ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
        ...(options.headers || {})
    };

    // On ajoute JSON uniquement si ce n'est pas du FormData
    if (!(options.body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }

    const response = await fetch(url, {
        ...options,
        headers
    });

    if (!response.ok) {
        const errorMessage = parseJson 
            ? await getErrorMessage(response) 
            : "Erreur API";

        throw new Error(errorMessage);
    }

    if (response.status === 401) {
        // 1. On vide le stockage local pour que l'app sache qu'on est déconnecté
        localStorage.removeItem('token');
        localStorage.removeItem('user'); 
        
        // 2. On redirige vers la page de login
        window.location.href = '/connexion';
        
        throw new Error("Session expirée. Veuillez vous reconnecter.");
    }

    if (!parseJson) {
        return null;
    }

    return response.json();
}

async function getErrorMessage(response) {
    try {
        const errorData = await response.json();
        return errorData?.message || "Erreur API";
    } catch {
        return "Erreur API";
    }
}

// GET ALL PIZZAS
export async function getPizzas() {
    const result = await request(API_URL_PIZZAS, {
        method: "GET",
    });

    // backend renvoie { success, data, messages }
    return result.data;
}

// GET PIZZA OF DAY
export async function getPizzaOfTheDay() {
    const result = await request(`${API_URL_PIZZAS}/today`, {
        method: "GET",
    });

    return result.data;
}

// POST PIZZA (Create)
export async function savePizza(pizzaData, token) {
    const result = await request(API_URL_PIZZAS, {
        method: "POST",
        token,
        body: JSON.stringify(pizzaData)
    });

    return result.data;
}

// PUT PIZZA (Update)
export async function updatePizza(pizzaData, id, token) {
    await request(`${API_URL_PIZZAS}/${id}`, {
        method: "PUT",
        token,
        body: JSON.stringify(pizzaData)
    }, false);
}

// DELETE PIZZA (Delete)
export async function deletePizza(id, token) {
    await request(`${API_URL_PIZZAS}/${id}`, {
        method: "DELETE",
        token,
    }, false);
}

// POST IMAGE PIZZA (Upload)
export async function uploadPizza(formData, token) {
    const data = await request(`${API_URL_UPLOAD_IMAGE_PIZZA}`, {
        method: "POST",
        body: formData,
        token,
    })

    return data.url;
}
