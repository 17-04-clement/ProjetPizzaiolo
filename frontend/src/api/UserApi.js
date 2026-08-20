const API_BASE_URL = 'https://localhost:7204/api/v1';
const API_URL_REGISTER = `${API_BASE_URL}/auth/register`;
const API_URL_LOGIN = `${API_BASE_URL}/auth/login`;
const API_URL_CHANGE_PASSWORD = `${API_BASE_URL}/users/me/change-password`;
const API_URL_USERS = `${API_BASE_URL}/users`;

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

// POST USER (Register)
export async function saveUser(userData) {
    const result = await request(API_URL_REGISTER, {
        method: "POST",
        body: JSON.stringify(userData)
    });

    return result.data;
}

// POST USER (Login)
export async function loginUser(userData) {
    return request(API_URL_LOGIN, {
        method: "POST",
        body: JSON.stringify(userData)
    });
}

// GET ALL USERS
export async function getUsers(token) {
    const result = await request(API_URL_USERS, {
        method: "GET",
        token
    });

    return result.data;
}

// GET USER BY ID
export async function getUserCurrent(id, token) {
    const result = await request(`${API_URL_USERS}/${id}`, {
        method: "GET",
        token
    });

    return result.data;
}

// PUT USER (Update)
export async function updateUser(id, userData, token) {
    await request(`${API_URL_USERS}/${id}`, {
        method: "PUT",
        token,
        body: JSON.stringify(userData)
    }, false);
}

// POST USER PASSWORD (Update User Password)
export async function changePasswordUser(passwordData, token) {
    await request(API_URL_CHANGE_PASSWORD, {
        method: "POST",
        token,
        body: JSON.stringify(passwordData)
    }, false);
}

// PATCH USER ROLE (Update User Role)
export async function changeRoleUser(id, roleData, token) {
    await request(`${API_URL_USERS}/${id}/role`, {
        method: "PATCH",
        token,
        body: JSON.stringify(roleData)
    }, false);
}

// DELETE USER (Delete)
export async function deleteUser(id, token){
    await request(`${API_URL_USERS}/${id}`, {
        method: "DELETE",
        token
    }, false);
}
