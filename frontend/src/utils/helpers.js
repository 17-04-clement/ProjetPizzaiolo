// FICHIER HELPERS DE FONCTION UTILITAIRES POUR LE SITE

// CONSTANTES :

const GENDERS = {
    Male: "Homme",
    Female: "Femme",
    Other: "Autre",
};

// Fonctions utilitaires :

// Fonction retournant les initiales de l'utilisateur
export function getInitiales(prenom, nom) {
    const p = String(prenom ?? "").trim();
    const n = String(nom ?? "").trim();

    if (!p || !n) return "";

    return (p[0] + "." + n[0] + ".").toUpperCase();
}

// Fonction pour mettre la première lettre en majuscule
export function capitalizeFirstLetter(stringValue) {
    if (typeof stringValue !== "string" || !stringValue) return "";

    return stringValue[0].toUpperCase() + stringValue.slice(1);
}

// Fonction utilitaire de mise en forme de la date de naissance de l'utilisateur
function getDatePart(date) {
    return date?.split("T")[0] ?? "";
}

export function formatBirthDate(date) {
    const datePart = getDatePart(date);

    if (!datePart) return "";

    const [year, month, day] = datePart.split("-");

    return `${day}/${month}/${year}`;
}

export function formatBirthDateForInput(date) {
    return getDatePart(date);
}

// Fonction utilitaire pour la traduction français du genre de l'utilisateur
export function formatGenderFR(genderValue) {
    return GENDERS[genderValue] ?? "Inconnu";
}

export function formatPhoneNumberInput(phoneNumberValue) {
    if (!phoneNumberValue || typeof phoneNumberValue !== "string") return "";

    // Supprimer le +33 et les espaces éventuels
    const cleanedNumber = phoneNumberValue.replace(/\s+/g, "").replace(/^\+33/, "");

    return cleanedNumber;
}

// Fonction d'affichage d'un format de Date
export const formatDate = (value) => {
    if (!value) return "";

    const date = new Date(value);
    
    return isNaN(date.getTime()) ? "" : date.toLocaleDateString('fr-FR');
};