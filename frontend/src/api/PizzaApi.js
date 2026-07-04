const API_BASE_URL = 'https://localhost:7204/api/v1';
const API_URL_PIZZAS = `${API_BASE_URL}/pizzas`;

export async function getPizzas() {
    const response = await fetch(API_URL_PIZZAS);

    if (!response.ok) {
        throw new Error("Erreur API");
    }

    const result = await response.json();

    // backend renvoie { success, data, messages }
    return result.data;
}
