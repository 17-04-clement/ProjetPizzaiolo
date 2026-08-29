const API_BASE_URL = 'https://localhost:7204/api/v1';
const API_URL_CUSTOM_PIZZAS = `${API_BASE_URL}/custom-pizzas`;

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

    if (response.status === 401) {
        // 1. On vide le stockage local pour que l'app sache qu'on est déconnecté
        localStorage.removeItem('token');
        localStorage.removeItem('user'); 
        
        // 2. On redirige vers la page de login
        window.location.href = '/connexion';
        
        throw new Error("Session expirée. Veuillez vous reconnecter.");
    }

    if (!response.ok) {
        const errorMessage = parseJson
            ? await getErrorMessage(response)
            : "Erreur API";

        throw new Error(errorMessage);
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

// GET ALL USERS CUSTOM PIZZAS (ADMIN)
export async function getAllUsersCustomPizzas(token) {
    const result = await request(`${API_URL_CUSTOM_PIZZAS}/admin`, {
        method: "GET",
        token
    });

    return result?.data ?? [];
}

// GET ALL CUSTOM PIZZAS (FOR USER CONNECTED)
export async function getAllCustomPizzas(token) {
    const result = await request(API_URL_CUSTOM_PIZZAS, {
        method: "GET",
        token
    });

    return result?.data ?? [];
}

// POST FAVORITE PIZZA (Create)
export async function saveCustomPizza(pizzaData, token) {
    const result = await request(`${API_URL_CUSTOM_PIZZAS}`, {
        method: "POST",
        token,
        body: JSON.stringify(pizzaData)
    });

    return result;
}

// PUT CUSTOM PIZZA (Update)
export async function updateCustomPizza(pizzaData, pizzaId, token) {
    await request(`${API_URL_CUSTOM_PIZZAS}/${pizzaId}`, {
        method: "PUT",
        token,
        body: JSON.stringify(pizzaData)
    }, false);
}

// REMOVE CUSTOM PIZZA (Delete)
export async function removeCustomPizza(pizzaId, token) {
    await request(`${API_URL_CUSTOM_PIZZAS}/${pizzaId}`, {
        method: "DELETE",
        token
    }, false);

    return true;
}