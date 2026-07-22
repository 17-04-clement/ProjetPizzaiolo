const API_BASE_URL = 'https://localhost:7204/api/v1';
const API_URL_REGISTER = `${API_BASE_URL}/auth/register`;
const API_URL_LOGIN = `${API_BASE_URL}/auth/login`;
const API_URL_CHANGE_PASSWORD = `${API_BASE_URL}/users/me/change-password`;
const API_URL_USERS = `${API_BASE_URL}/users`;

async function request(url, options = {}, parseJson = true) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
            ...(options.headers || {})
        }
    });

    if (!response.ok) {
        const errorMessage = parseJson ? await getErrorMessage(response) : "Erreur API";
        const error = new Error(errorMessage);
        error.status = response.status; // AJOUT : stocke le code 401, 500, etc.
        throw error;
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

export async function saveUser(userData) {
    const result = await request(API_URL_REGISTER, {
        method: "POST",
        body: JSON.stringify(userData)
    });

    return result.data;
}

export async function loginUser(userData) {
    return request(API_URL_LOGIN, {
        method: "POST",
        body: JSON.stringify(userData)
    });
}

export async function getUsers(token) {
    const result = await request(API_URL_USERS, {
        method: "GET",
        token
    });

    return result.data;
}

export async function getUserCurrent(id, token) {
    const result = await request(`${API_URL_USERS}/${id}`, {
        method: "GET",
        token
    });

    return result.data;
}

export async function updateUser(id, userData, token) {
    await request(`${API_URL_USERS}/${id}`, {
        method: "PUT",
        token,
        body: JSON.stringify(userData)
    }, false);
}

export async function changePasswordUser(passwordData, token) {
    try {
        await request(API_URL_CHANGE_PASSWORD, {
            method: "POST",
            token,
            body: JSON.stringify(passwordData)
        }, false);

        return { success: true };
    } catch {
        return { success: false, message: "Mauvais mot de passe actuel" };
    }
}

export async function changeRoleUser(id, roleData, token) {
    await request(`${API_URL_USERS}/${id}/role`, {
        method: "PATCH",
        token,
        body: JSON.stringify(roleData)
    }, false);
}

export async function deleteUser(id, token){
    await request(`${API_URL_USERS}/${id}`, {
        method: "DELETE",
        token
    }, false);
}