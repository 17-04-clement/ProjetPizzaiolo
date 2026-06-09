const API_URL = "https://localhost:7204/api/v1/pizzas";

export async function getPizzas() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Erreur API");
    }

    const result = await response.json();

    // 👇 ton backend renvoie { success, data, messages }
    return result.data;
}