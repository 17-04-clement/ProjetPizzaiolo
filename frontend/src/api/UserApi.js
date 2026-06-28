const API_URL_REGISTER = "https://localhost:7204/api/v1/auth/register";
const API_URL_LOGIN = "https://localhost:7204/api/v1/auth/login";
const API_URL_GET_USERS = "https://localhost:7204/api/v1/users";

export async function saveUser(userData) {
    const response = await fetch(API_URL_REGISTER, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    if (!response.ok) {
        throw new Error("Erreur API");
    }

    const result = await response.json();

    // POST register User renvoie : { success, data, messages }
    return result.data;
}

export async function loginUser(userData) {
    const response = await fetch(API_URL_LOGIN, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)});

    if (!response.ok) {
        throw new Error("Erreur API");
    }

    const result = await response.json();

    // POST Login User renvoie : { token, user : {id, email, userName, role} }
    return result;
}

export async function getUsers(token){
    const response = await fetch(API_URL_GET_USERS, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });

    if (!response.ok) {
        throw new Error("Erreur API");
    }

    const result = await response.json();

    // GET Users renvoie : { success, data, messages }
    return result.data;
}

export async function getUserCurent(id, token){
    const response = await fetch(API_URL_GET_USERS + "/" + id, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });

    if (!response.ok) {
        throw new Error("Erreur API");
    }

    const result = await response.json();

    // GET Users by ID renvoie : { success, data, messages }
    return result.data;
}