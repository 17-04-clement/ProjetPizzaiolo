const API_BASE_URL = 'https://localhost:7204/api/v1';
const API_URL_FAVORITE_PIZZAS = `${API_BASE_URL}/favorite-pizzas`;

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

// GET FAVORITE PIZZAS
export async function getFavoritePizzas(token) {
    const result = await request(API_URL_FAVORITE_PIZZAS, {
        method: "GET",
        token
    });

    return result?.data ?? [];
}

// POST FAVORITE PIZZA
export async function addFavoritePizza(pizzaId, token) {
    const result = await request(`${API_URL_FAVORITE_PIZZAS}/${pizzaId}`, {
        method: "POST",
        token
    });

    return result;
}

// DELETE FAVORITE PIZZA
export async function removeFavoritePizza(pizzaId, token) {
    await request(`${API_URL_FAVORITE_PIZZAS}/${pizzaId}`, {
        method: "DELETE",
        token
    }, false);

    return true;
}
